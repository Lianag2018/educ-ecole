// « Mon film dans ma tête » — version à la première personne : c’est le personnage qui parle (« je »), pas un narrateur.
// Chaque histoire garde les 16 mêmes scènes (même ordre, mêmes images) ; seules les paroles, les questions et les mots à pratiquer changent.
// Version longue et chantée : phrases riches, bruitages, humour, refrain après les scènes 4, 8, 12 et 16 (on apprend par couplets, comme une chanson).
// « Qui ? » demande toujours : qui est « je » dans cette histoire ? (remplacer le pronom par le nom).
// mot : un « mot nouveau » expliqué avant l’histoire (il apparaît dans le texte).
export const JE=Object.freeze({
 grenouille: {
  s: [
   "Je m’appelle [[Léa|qui]]. [[Samedi matin|quand]], je marche au bord de [[l’étang|ou]]. Il est tôt, il n’y a personne, et l’herbe est encore mouillée de rosée.",
   "J’entends un bruit dans les roseaux : plic, ploc, plic. Je m’arrête, je retiens mon souffle et je tends l’oreille.",
   "Soudain, une [[grenouille verte|quoi]] saute sur ma botte ! Je sursaute et je lâche un cri que tout l’étang a entendu.",
   "Je rigole, parce que j’ai eu peur pour rien. Je la prends dans mes mains et je la remets dans l’eau, doucement, sans lui faire de mal.",
   "Le lendemain, je retourne près de l’étang. Je me dis que ce serait cool de la revoir, juste pour voir.",
   "Elle est là, toute mouillée, installée sur une feuille comme si elle m’attendait. Elle me regarde avec un air de superstar.",
   "Une abeille passe en bourdonnant autour de nous. Bzzz ! On dirait qu’elle vient nous saluer, ou nous critiquer.",
   "Je souris et je rentre à la maison, la tête pleine d’idées. J’ai déjà hâte de tout raconter à mes amies.",
   "Un matin, j’invente un défi avec elle : voir jusqu’où elle peut sauter sans se fatiguer.",
   "Je lance un caillou dans l’eau : plouf ! Elle plonge en éclaboussant tout, et je me retrouve trempée de la tête aux pieds.",
   "Une libellule bleue glisse au-dessus de l’eau. Ses ailes brillent comme du verre, et elle ne fait aucun bruit.",
   "Je suis contente : je n’ai plus peur du tout. J’ai un nouveau copain, même s’il est vert et qu’il ne parle pas.",
   "Soudain, la pluie se met à tomber sur l’étang. Les gouttes dessinent des cercles sur l’eau, des centaines à la fois.",
   "Nous courons sous mon parapluie, elle dans ma main et moi sous le tissu rouge. On rit toutes les deux, et on est trempées quand même.",
   "Le ciel redevient bleu et un arc-en-ciel brille au-dessus de l’étang. Je reste là, sans bouger, à le regarder en entier.",
   "Je lui dis : à demain, ma grenouille ! Je suis sûre qu’elle m’a répondu avec son plus beau coassement."
  ],
  ref: "Ouille, ouille, ouille, ma grenouille est mouillée ! Je ris, elle plonge, c’est ma meilleure journée !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je me promène ?",
   quand: "Quand est-ce que je me promène ?",
   quoi: "Qu’est-ce qui saute sur ma botte ?"
  },
  sub: {
   ask: "Dans « Elle est là, toute mouillée », qui est « elle » ?",
   rep: "la grenouille"
  },
  practice: [
   [
    "gre",
    "nouille"
   ],
   [
    "é",
    "cla",
    "bous",
    "sant"
   ],
   [
    "li",
    "bel",
    "lule"
   ],
   [
    "bour",
    "don",
    "nant"
   ],
   [
    "pa",
    "ra",
    "pluie"
   ],
   [
    "mouil",
    "lée"
   ],
   [
    "sur",
    "sau",
    "te"
   ],
   [
    "cail",
    "lou"
   ],
   [
    "a",
    "beille"
   ],
   [
    "sou",
    "dain"
   ]
  ],
  mot: {
   mot: "éclaboussant",
   sens: "qui fait gicler l’eau partout"
  },
  refVideo: "icons/films/grenouille-refrain.mp4"
 },
 perroquet: {
  s: [
   "Je m’appelle [[Rémi|qui]]. [[Ce matin|quand]], j’ouvre la cage de mon perroquet dans [[la cuisine|ou]], pendant que maman prépare le déjeuner.",
   "Mon perroquet vert sort de sa cage et bat des ailes très fort. Frrr, frrr ! Les papiers volent sur la table.",
   "Il me dit [[Bonjour|quoi]] avec une voix drôle, une voix de monsieur enrhumé, et moi, j’éclate de rire.",
   "Je rigole tellement que j’en ai mal au ventre. Je lui donne une graine de tournesol pour le remercier.",
   "Il vole jusqu’à la fenêtre et s’accroche au rideau avec ses petites griffes. Il regarde dehors avec curiosité.",
   "Il voit un chien dans le jardin. Le chien lève la tête et se demande qui a parlé.",
   "Il crie : bonjour ! Le chien est surpris, il fait un pas en arrière, puis un autre, la queue entre les pattes.",
   "Le chien aboie : ouaf, ouaf ! Et moi, je ris encore, jusqu’à en avoir les larmes aux yeux.",
   "Le soir, je prépare une salade pour le souper. Mon perroquet me regarde couper les tomates, la tête penchée.",
   "Il picore un morceau de pain sur le comptoir, sans que personne le voie. Il est vraiment très malin.",
   "Soudain, il fait tomber la bouteille de lait. Splash ! Le lait coule sur le plancher et fait une grande flaque blanche.",
   "Je nettoie le plancher avec une éponge avant que maman arrive. Je frotte, je frotte, je frotte !",
   "Je lui dis : tu es un vrai clown ! Il me regarde avec un œil rond, comme s’il comprenait tout.",
   "Il répète avec ma voix : clown ! clown ! clown ! On dirait mon écho, mais en plus rigolo.",
   "Nous rions aux éclats, lui et moi. Maman arrive dans la cuisine et rit aussi quand elle voit le plancher.",
   "Le soir, il dort dans sa cage, la tête sous l’aile, et moi dans mon lit, avec encore le sourire."
  ],
  ref: "Bonjour, bonjour, bonjour, mon perroquet est drôle, drôle, drôle toujours !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que j’ouvre la cage ?",
   quand: "Quand est-ce que j’ouvre la cage ?",
   quoi: "Qu’est-ce que mon perroquet me dit ?"
  },
  sub: {
   ask: "Dans « Il crie : bonjour ! », qui est « il » ?",
   rep: "le perroquet"
  },
  practice: [
   [
    "per",
    "ro",
    "quet"
   ],
   [
    "bou",
    "teille"
   ],
   [
    "é",
    "pon",
    "ge"
   ],
   [
    "plan",
    "cher"
   ],
   [
    "é",
    "clats"
   ],
   [
    "ma",
    "lin"
   ],
   [
    "tour",
    "ne",
    "sol"
   ],
   [
    "fe",
    "nê",
    "tre"
   ],
   [
    "comp",
    "toir"
   ],
   [
    "clown"
   ]
  ],
  mot: {
   mot: "surpris",
   sens: "qui ne s’attendait pas à ça"
  }
 },
 cacatoes: {
  s: [
   "Je m’appelle [[Nina|qui]]. [[Samedi|quand]], je vois un cacatoès tout blanc dans [[le jardin|ou]], posé sur la clôture, comme s’il me surveillait.",
   "Sa crête jaune se dresse sur sa tête comme une couronne de roi. Je n’ai jamais rien vu d’aussi beau.",
   "Il danse sur une [[branche|quoi]] en balançant la tête de gauche à droite. Il chante aussi, un peu faux, mais avec beaucoup de cœur.",
   "Je l’applaudis très fort et je lui lance une noix. Il l’attrape avec sa patte, comme si c’était un cadeau.",
   "Mon chien entre dans le jardin en courant, la langue sortie, et il renifle partout pour trouver le visiteur.",
   "Le cacatoès sursaute et s’envole sur le toit. De là-haut, il regarde mon chien avec de gros yeux ronds.",
   "Je l’appelle doucement : viens, mon beau cacatoès ! Je tends la main et je reste très, très calme.",
   "Il revient se poser sur ma main, léger comme une plume. Je sens ses petites griffes chatouiller ma peau.",
   "Le lendemain, j’apporte du pain et des raisins sucrés. Je les installe sur la table du jardin, en les alignant.",
   "Il picore une graine, puis une noix, puis un raisin. Il choisit chaque morceau avec beaucoup d’adresse.",
   "Soudain, une abeille bourdonne près de lui. Bzzz ! Il la regarde, la tête de côté, très intrigué.",
   "Il bat des ailes et crie très fort pour la chasser. Moi, je me bouche les oreilles en riant.",
   "Je ris et je lui chante une chanson que j’ai apprise à l’école, avec des gestes et tout.",
   "Il la répète avec sa voix rigolote, mot après mot, note après note, sans se tromper une seule fois.",
   "Le soleil se couche et le ciel devient orange, puis rose, puis violet. Tout est calme dans le jardin.",
   "Je lui dis : bonne nuit, mon petit cacatoès ! Il ferme un œil, puis l’autre, et il s’endort sur sa branche."
  ],
  ref: "Cacatoès, cacatoès, ta crête est ma couronne, danse, danse, danse, mon ami !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je vois le cacatoès ?",
   quand: "Quand est-ce que je vois le cacatoès ?",
   quoi: "Sur quoi l’oiseau danse-t-il ?"
  },
  sub: {
   ask: "Dans « Je l’appelle », qui est « l’ » ?",
   rep: "le cacatoès"
  },
  practice: [
   [
    "ca",
    "ca",
    "toès"
   ],
   [
    "crê",
    "te"
   ],
   [
    "cou",
    "ron",
    "ne"
   ],
   [
    "ap",
    "plau",
    "dis"
   ],
   [
    "a",
    "beille"
   ],
   [
    "bour",
    "don",
    "ne"
   ],
   [
    "a",
    "dres",
    "se"
   ],
   [
    "a",
    "dres",
    "se"
   ],
   [
    "chan",
    "son"
   ],
   [
    "in",
    "tri",
    "gué"
   ]
  ],
  mot: {
   mot: "sursaute",
   sens: "fait un petit bond de peur"
  }
 },
 licorne: {
  s: [
   "Je m’appelle [[Emma|qui]]. [[Ce soir|quand]], je me promène et je trouve une licorne blanche dans [[la forêt|ou]]. Elle me regarde sans bouger.",
   "Sa corne brille comme une étoile. La lumière danse sur les arbres autour de nous, et tout devient doré.",
   "Elle touche une [[fleur|quoi]] du bout de sa corne, et la fleur devient dorée ! Je n’en crois pas mes yeux.",
   "Je souris et je lui fais un grand câlin. Sa crinière sent la vanille et ses yeux sont doux comme du miel.",
   "Un petit lapin pleure sous un sapin : il s’est blessé la patte. Ses larmes tombent sur la mousse.",
   "La corne brille et le soigne doucement. La patte du lapin devient toute rose, comme neuve.",
   "Il va mieux et il me dit merci avec son petit nez qui remue. Je lui donne une caresse sur la tête.",
   "La licorne et moi, nous rentrons ensemble, côte à côte, pendant que la lune monte dans le ciel.",
   "Le lendemain, je la retrouve près d’un ruisseau. Elle boit de l’eau fraîche, et les gouttes brillent sur son museau.",
   "À droite, une grenouille saute sur un rocher glissant. Elle fait une grimace, puis elle plonge : plouf !",
   "La licorne trempe sa corne dans une flaque, et l’eau se met à tourner, tourner, comme un petit tourbillon de lumière.",
   "L’eau devient brillante comme un arc-en-ciel. Je mets mes mains dedans : elle est chaude, comme un bain.",
   "Un petit lutin surgit derrière un arbre. Il a un chapeau pointu et une grande barbe en coton.",
   "Quelle surprise : il nous donne une clé en or ! Elle brille dans sa main, et elle est un peu lourde.",
   "Nous ouvrons un coffre plein de fruits brillants. Il y a des pommes d’or, des cerises d’argent et des poires bleues.",
   "Je lui dis : à demain, ma belle licorne ! Elle penche la tête et sa corne s’allume une dernière fois."
  ],
  ref: "Brille, brille, ma licorne, brille, brille dans la nuit, nous sommes amies pour la vie !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je trouve la licorne ?",
   quand: "Quand est-ce que je trouve la licorne ?",
   quoi: "Qu’est-ce qui devient doré ?"
  },
  sub: {
   ask: "Dans « je la retrouve », qui est « la » ?",
   rep: "la licorne"
  },
  practice: [
   [
    "li",
    "cor",
    "ne"
   ],
   [
    "fla",
    "que"
   ],
   [
    "bles",
    "sé"
   ],
   [
    "tour",
    "bil",
    "lon"
   ],
   [
    "ruis",
    "seau"
   ],
   [
    "sur",
    "pri",
    "se"
   ],
   [
    "glis",
    "sant"
   ],
   [
    "sur",
    "git"
   ],
   [
    "bril",
    "lants"
   ],
   [
    "lu",
    "tin"
   ]
  ],
  mot: {
   mot: "surgit",
   sens: "apparaît tout à coup"
  }
 },
 patinoire: {
  s: [
   "Je m’appelle [[Max|qui]]. [[Dimanche après-midi|quand]], je vais à [[la patinoire|ou]] avec mon grand frère. Il fait très froid, mais je suis bien content.",
   "Je mets ma tuque rouge et mes grosses mitaines. Je serre fort mes patins, un lacet après l’autre.",
   "Tout à coup, un [[chien|quoi]] entre sur la glace en courant ! Ses pattes glissent dans tous les sens.",
   "Tout le monde rit, c’est tellement drôle. Même le monsieur de la Zamboni rit et fait un grand signe de la main.",
   "J’attrape le chien dans mes bras avant qu’il glisse encore. Il est tout chaud et tout tremblant.",
   "Mon frère glisse sur le ventre, les bras en avant, comme un pingouin. Il rit si fort qu’il ne peut plus se relever.",
   "J’enroule mon foulard autour du chien pour qu’il n’ait pas froid. Il a l’air d’un petit champion, tout emmitouflé.",
   "Ensuite, nous buvons un chocolat chaud, avec de la crème fouettée. Miam ! Mes doigts dégèlent doucement.",
   "Le lendemain, je retourne à la patinoire. Cette fois, je veux apprendre un nouveau truc, et je suis décidé.",
   "J’apprends à reculer sans me faire mal. Je plie un peu les genoux, je pousse, et je glisse en arrière.",
   "Mon frère me montre comment freiner, les pieds en forme de V. Il répète patiemment jusqu’à ce que je comprenne.",
   "Je tombe, mais je me relève bien vite, parce que tomber, ça fait partie du jeu. Personne ne se moque de moi.",
   "Le chien court après la rondelle, tout excité. Il l’attrape avec sa gueule et il la rapporte comme un vrai joueur.",
   "Je la lance et elle entre dans le filet ! Le gardien n’a même pas eu le temps de bouger.",
   "Tout le monde crie : bravo, Max ! Mon frère lève mon bras en l’air, comme dans les grandes parties.",
   "Je suis épuisé : je rentre dormir dans mon lit, avec encore le bruit des patins dans la tête."
  ],
  ref: "Je glisse, je glisse, je glisse sur la glace, personne ne me dépasse, bravo, bravo, Max !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je vais ?",
   quand: "Quand est-ce que je vais patiner ?",
   quoi: "Qu’est-ce qui entre sur la glace en courant ?"
  },
  sub: {
   ask: "Dans « Je la lance », qui est « la » ?",
   rep: "la rondelle"
  },
  practice: [
   [
    "pa",
    "ti",
    "noi",
    "re"
   ],
   [
    "pin",
    "gouin"
   ],
   [
    "mi",
    "tai",
    "nes"
   ],
   [
    "re",
    "cu",
    "ler"
   ],
   [
    "frei",
    "ner"
   ],
   [
    "ron",
    "del",
    "le"
   ],
   [
    "cho",
    "co",
    "lat"
   ],
   [
    "é",
    "pui",
    "sé"
   ],
   [
    "glis",
    "se"
   ],
   [
    "fi",
    "let"
   ]
  ],
  mot: {
   mot: "épuisé",
   sens: "très, très fatigué"
  }
 },
 cabane: {
  s: [
   "Je m’appelle [[Lou|qui]]. [[Au printemps|quand]], Papi nous emmène, ma sœur et moi, à [[la cabane|ou]]. Il y a encore de la neige entre les arbres.",
   "Nous goûtons la [[tire d’érable|quoi]] sur la neige. Elle est froide, collante et sucrée, et elle s’enroule sur un bâton.",
   "J’ai les doigts tout collants et le menton aussi. Ma sœur se met du sirop jusque dans les cheveux.",
   "Papi nous donne des serviettes en riant. Il dit qu’il n’a jamais vu deux enfants aussi sucrés.",
   "Dans la cabane, le sirop bouillonne dans un énorme chaudron. De la vapeur monte vers le toit et sent bon.",
   "Papi en goûte une cuillère et me dit : miam ! Ses yeux brillent, il hoche la tête et il me fait un clin d’œil.",
   "Je mange des crêpes bien chaudes, avec beaucoup de sirop, du bacon et des œufs. Je n’arrive plus à m’arrêter.",
   "Nous rentrons le ventre plein, un peu endormis, et le visage encore collant. La route est longue mais douce.",
   "Le lendemain, j’aide Papi avec les seaux. Je les porte à deux mains, parce qu’ils sont lourds et pleins.",
   "Je verse l’eau d’érable dans un grand baril. Elle est claire comme de l’eau, mais elle a un goût tout doux.",
   "Papi m’explique comment on fait le sirop : il faut faire bouillir l’eau très longtemps, jusqu’à ce qu’elle devienne sucrée.",
   "J’écoute avec attention, la bouche grande ouverte. Je veux tout retenir pour le raconter à mes amis.",
   "Un écureuil grimpe sur le toit de la cabane. Il court sur les tuiles, la queue en trompette.",
   "Il vole une noix sur la table et file comme l’éclair. Papi n’a même pas le temps de dire un mot.",
   "Je cours après lui avec ma sœur, en riant. Nous tournons autour de la cabane trois fois, sans jamais l’attraper.",
   "Je dis à Papi : quelle belle journée ! Il me serre dans ses bras, et je sens l’odeur du sirop dans son manteau."
  ],
  ref: "Glou, glou, glou, le sirop bouillonne, miam, miam, miam, c’est tellement bon !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que nous allons ?",
   quand: "Quand est-ce que nous y allons ?",
   quoi: "Qu’est-ce que nous goûtons sur la neige ?"
  },
  sub: {
   ask: "Dans « Il vole une noix », qui est « il » ?",
   rep: "l’écureuil"
  },
  practice: [
   [
    "ca",
    "ba",
    "ne"
   ],
   [
    "é",
    "ra",
    "ble"
   ],
   [
    "chau",
    "dron"
   ],
   [
    "si",
    "rop"
   ],
   [
    "bouil",
    "lon",
    "ne"
   ],
   [
    "ex",
    "pli",
    "que"
   ],
   [
    "at",
    "ten",
    "tion"
   ],
   [
    "é",
    "cu",
    "reuil"
   ],
   [
    "col",
    "lants"
   ],
   [
    "va",
    "peur"
   ]
  ],
  mot: {
   mot: "bouillonne",
   sens: "fait de grosses bulles parce que c’est très chaud"
  }
 },
 chat: {
  s: [
   "Je m’appelle [[Zoé|qui]]. [[Ce soir|quand]], je cherche mon chat partout dans la maison. Je l’appelle : minou, minou, minou !",
   "Je regarde dans la cuisine, sous la table, derrière le frigo, puis dans ma chambre, sous mon lit. Rien du tout.",
   "Je trouve Minou endormi [[dans le panier à linge|ou]], roulé en boule sur une serviette. On ne voit que le bout de son nez.",
   "Je souris et je le laisse dormir encore un peu. Je lui caresse l’oreille du bout du doigt.",
   "Il se réveille et s’étire, d’abord les pattes de devant, puis celles de derrière, en faisant un grand bâillement.",
   "Il saute dans mes bras en ronronnant, et il frotte sa tête contre mon menton. Il est tout chaud.",
   "Je le porte jusqu’à la cuisine. Il se laisse faire, comme un petit bébé, et il me regarde de ses yeux verts.",
   "Il boit son lait dans un bol, schlap, schlap, schlap, et ses moustaches deviennent toutes blanches.",
   "Le lendemain, je joue avec une grosse balle de laine rouge. Je la lance et la fais rouler sur le plancher.",
   "Il attrape la balle en l’air avec ses deux pattes. Il tombe sur le dos et il roule en riant, enfin, presque.",
   "Elle roule sous le grand fauteuil, tout au fond, là où il fait noir. On n’aperçoit plus qu’un petit bout de laine.",
   "Il se glisse dessous pour la chercher, en se tortillant. Je ne vois plus que sa queue qui bouge.",
   "Il ressort avec un [[petit bouton|quoi]] dans la gueule, un bouton que je cherchais depuis des semaines. Quel détective !",
   "Il est malin ! Je lui donne un biscuit au poisson et il le croque avec un petit bruit de plaisir.",
   "Le soir, il ronronne sur mon lit et je soupire de joie. Sa patte est posée sur ma main.",
   "Je lui dis : bonne nuit, mon beau chat ! Je ferme les yeux, et je l’entends ronronner jusqu’au matin."
  ],
  ref: "Ron, ron, ron, mon chat ronronne, ron, ron, ron, mon petit malin !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je trouve Minou ?",
   quand: "Quand est-ce que je cherche mon chat ?",
   quoi: "Qu’est-ce que Minou rapporte avec la balle ?"
  },
  sub: {
   ask: "Dans « Elle roule sous le grand fauteuil », qui est « elle » ?",
   rep: "la balle"
  },
  practice: [
   [
    "pa",
    "nier"
   ],
   [
    "en",
    "dor",
    "mi"
   ],
   [
    "é",
    "ti",
    "re"
   ],
   [
    "ron",
    "ron",
    "ne"
   ],
   [
    "plai",
    "sir"
   ],
   [
    "fau",
    "teuil"
   ],
   [
    "pois",
    "son"
   ],
   [
    "bou",
    "ton"
   ],
   [
    "cui",
    "si",
    "ne"
   ],
   [
    "lai",
    "ne"
   ]
  ],
  mot: {
   mot: "malin",
   sens: "qui est rusé et débrouillard"
  }
 },
 "pique-nique": {
  s: [
   "Je m’appelle [[Noah|qui]]. [[Mercredi|quand]], je fais un pique-nique [[au parc|ou]] avec mon panier, mon ballon et ma plus belle casquette.",
   "J’étends ma couverture sur l’herbe, bien à plat, et je pose mon panier au milieu. Le soleil brille, tout est parfait.",
   "Un [[écureuil|quoi]] prend mon sandwich et grimpe dans l’arbre ! Je le regarde, la bouche ouverte, sans bouger.",
   "Je mange mes fruits en riant, une pomme, des raisins et une banane. Je garde une petite pomme pour plus tard.",
   "Un chien arrive avec un ballon dans la gueule. Il a de grandes oreilles et une queue qui remue sans arrêt.",
   "Il fouille dans mon panier avec son nez, en cherchant quelque chose de bon. Il est vraiment curieux.",
   "Je lui donne un morceau de jambon. Il le mange en deux secondes et me regarde pour en avoir encore.",
   "Il remue la queue et aboie : ouaf ! Moi, j’éclate de rire et je lui gratte le dessus de la tête.",
   "Après le repas, je joue au ballon avec lui. Je le lance, et il court si vite que ses oreilles volent.",
   "Le ballon roule jusqu’à la fontaine, rebondit sur le bord, puis tombe dans l’eau avec un grand ploc.",
   "Surprise : le chien plonge et me le rapporte ! Il est fier, il me regarde, le ballon bien serré dans sa gueule.",
   "Il secoue sa fourrure mouillée et m’arrose de la tête aux pieds. Brrr ! L’eau est glacée.",
   "Je suis trempé et je rigole, je rigole, je n’arrive plus à m’arrêter. Mon chapeau est tout dégoulinant.",
   "Le soleil se cache derrière un nuage. Il fait un peu plus frais, et le parc devient tout silencieux.",
   "Je plie bien ma couverture, il est temps de partir. Je mets le panier sous mon bras et le ballon dessus.",
   "Je lui dis : à bientôt, petit chien ! Il remue la queue une dernière fois et il court rejoindre son maître."
  ],
  ref: "Pique, pique, pique-nique, au parc avec mon chien, c’est bien, c’est bien, c’est très bien !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je fais mon pique-nique ?",
   quand: "Quand est-ce que je fais mon pique-nique ?",
   quoi: "Quel animal me vole mon sandwich ?"
  },
  sub: {
   ask: "Dans « me le rapporte », qui est « le » ?",
   rep: "le ballon"
  },
  practice: [
   [
    "cou",
    "ver",
    "tu",
    "re"
   ],
   [
    "sand",
    "wich"
   ],
   [
    "cu",
    "rieux"
   ],
   [
    "jam",
    "bon"
   ],
   [
    "fon",
    "tai",
    "ne"
   ],
   [
    "four",
    "ru",
    "re"
   ],
   [
    "trem",
    "pé"
   ],
   [
    "grim",
    "pe"
   ],
   [
    "fouil",
    "le"
   ],
   [
    "bal",
    "lon"
   ]
  ],
  mot: {
   mot: "fouille",
   sens: "cherche partout avec le nez ou les mains"
  }
 },
 anniversaire: {
  s: [
   "Je m’appelle [[Mia|qui]]. [[Aujourd’hui|quand]], c’est mon anniversaire ! Je me réveille tôt, le cœur qui bat très fort.",
   "La fête a lieu [[à la maison|ou]]. Il y a des ballons de toutes les couleurs partout et une grande banderole.",
   "Maman m’apporte un gâteau au [[chocolat|quoi]], avec une montagne de crème et des petits bonbons dessus.",
   "Je souffle mes chandelles et je fais un vœu. Je le garde pour moi, parce que c’est un secret.",
   "Mes invités arrivent avec des cadeaux plein les bras. Ils sonnent à la porte, les uns après les autres.",
   "J’ouvre un paquet avec un ruban doré. Je défais le nœud lentement, parce que j’ai trop hâte de voir.",
   "Surprise : il y a un lapin en peluche dedans, tout doux, avec de longues oreilles et un nœud rose.",
   "Je le serre dans mes bras très fort. Je décide de l’appeler Gaston, parce que ça lui va très bien.",
   "Ensuite, nous jouons dans le jardin, à cache-cache, à la tag et à la chaise musicale. Tout le monde rit.",
   "Nous courons après un ballon rouge qui rebondit dans tous les sens. Personne n’arrive à l’attraper.",
   "Un clown déguisé en pirate arrive avec un grand chapeau noir. Il a un faux crochet à la main.",
   "Il sort une grenouille de son chapeau ! Elle saute sur la table et fait un grand plouf dans le jus.",
   "Tout le monde applaudit, c’est drôle. Même mon petit frère, qui a pourtant peur des clowns, applaudit.",
   "Papa coupe le gâteau en huit parts égales. Il fait très attention, la langue sortie, pour que ce soit juste.",
   "Chacun mange sa part avec une fourchette, doucement. Il y a de la crème sur tous les nez.",
   "Je dis merci à tous : quelle belle journée ! Je suis un peu fatiguée, mais tellement heureuse."
  ],
  ref: "Hip, hip, hip, hourra, c’est mon anniversaire, quelle surprise, quelle belle journée !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que la fête a lieu ?",
   quand: "Quand est-ce que je fête mon anniversaire ?",
   quoi: "Quel gâteau maman m’apporte-t-elle ?"
  },
  sub: {
   ask: "Dans « Je le serre dans mes bras », qui est « le » ?",
   rep: "le lapin en peluche"
  },
  practice: [
   [
    "an",
    "ni",
    "ver",
    "sai",
    "re"
   ],
   [
    "chan",
    "del",
    "les"
   ],
   [
    "in",
    "vi",
    "tés"
   ],
   [
    "ca",
    "deaux"
   ],
   [
    "ru",
    "ban"
   ],
   [
    "pe",
    "lu",
    "che"
   ],
   [
    "ban",
    "de",
    "ro",
    "le"
   ],
   [
    "gre",
    "nouille"
   ],
   [
    "four",
    "chet",
    "te"
   ],
   [
    "se",
    "cret"
   ]
  ],
  mot: {
   mot: "déguisé",
   sens: "habillé pour ressembler à quelqu’un d’autre"
  }
 },
 jardin: {
  s: [
   "Je m’appelle [[Alex|qui]]. [[En mai|quand]], je plante des [[carottes|quoi]] [[chez Mamie|ou]]. La terre est douce et sent bon la pluie.",
   "Je creuse de petits trous avec une pelle, bien alignés, comme un vrai jardinier. Mamie me montre la bonne profondeur.",
   "J’arrose mes graines tous les jours, avec un petit arrosoir bleu. Je ne manque jamais un seul matin.",
   "Deux mois plus tard, elles sont prêtes ! Les feuilles vertes sortent de terre, toutes fines et toutes frisées.",
   "Mamie arrive avec une grande corbeille en osier. Elle porte son chapeau de paille et ses gants de jardin.",
   "Je tire les carottes une par une, tout doucement. Certaines sont petites, d’autres sont longues comme mon bras.",
   "Un lapin gris sort des buissons, le nez qui bouge. Il s’arrête, observe, et ne fait pas un seul bruit.",
   "Il a de grandes oreilles et il grignote une carotte en cachette. Crounch, crounch, crounch ! On l’entend de loin.",
   "Je lui tends une carotte dans ma main. Je ne bouge pas, je retiens ma respiration, comme à la chasse aux papillons.",
   "Il la prend doucement avec ses dents, sans me toucher. Puis il s’enfuit en sautant, content de son butin.",
   "Mamie rit : il est très gourmand ! Elle dit qu’il reviendra demain avec toute sa famille.",
   "Nous rentrons avec la corbeille pleine, lourde et croquante. Mamie et moi chantons en marchant.",
   "Dans la cuisine, Mamie prépare une soupe. Elle sort la grosse marmite, l’huile, les oignons et le sel.",
   "Je lave les carottes sous l’eau. L’eau devient brune, puis claire, et mes mains sont toutes froides.",
   "Mamie les coupe avec un couteau, en rondelles bien régulières. Elles tombent dans la marmite : plouf, plouf, plouf !",
   "Le soir, je mange un bol de soupe chaude, avec du pain et du beurre. C’est la meilleure soupe du monde, parce que je l’ai faite pousser."
  ],
  ref: "Une carotte, deux carottes, trois carottes dans ma main, c’est mon jardin, c’est mon grand matin !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je plante mes carottes ?",
   quand: "Quand est-ce que je plante mes carottes ?",
   quoi: "Qu’est-ce que je plante ?"
  },
  sub: {
   ask: "Dans « elles sont prêtes », qui sont « elles » ?",
   rep: "les carottes"
  },
  practice: [
   [
    "ca",
    "rot",
    "tes"
   ],
   [
    "buis",
    "sons"
   ],
   [
    "gri",
    "gno",
    "te"
   ],
   [
    "gour",
    "mand"
   ],
   [
    "dou",
    "ce",
    "ment"
   ],
   [
    "fri",
    "sées"
   ],
   [
    "cou",
    "teau"
   ],
   [
    "bu",
    "tin"
   ],
   [
    "ar",
    "ro",
    "se"
   ],
   [
    "ca",
    "chet",
    "te"
   ]
  ],
  mot: {
   mot: "corbeille",
   sens: "un panier sans couvercle"
  }
 },
 bibliotheque: {
  s: [
   "Je m’appelle [[Lila|qui]]. [[Jeudi après l’école|quand]], je vais à [[la bibliothèque|ou]] avec mon sac à dos et ma carte. J’adore cet endroit qui sent le papier.",
   "Je cherche un livre sur les dinosaures. Je passe devant les contes, les bandes dessinées, les livres de recettes.",
   "La bibliothécaire me montre une étagère tout en haut. Elle prend un petit escabeau et m’aide à atteindre le livre.",
   "J’emprunte [[trois livres|quoi]] avec ma carte. La dame fait bip, bip, bip, et elle me souhaite une bonne lecture.",
   "Dehors, il pleut très fort. Les gouttes tombent sur le trottoir, et les voitures font de grosses vagues.",
   "Je mets mon imperméable jaune et je serre bien mes livres sous mon manteau, pour qu’ils restent au sec.",
   "J’attends l’autobus sous la pluie, sur le banc, en comptant les voitures rouges. J’en trouve sept.",
   "Il arrive et je monte dedans, trempée, mais contente. Le chauffeur me fait un petit signe de la tête.",
   "Je rentre à la maison toute mouillée. J’enlève mes bottes sur le tapis, et je les range dans l’entrée.",
   "Je me sèche avec une serviette bien chaude, qui sort de la sécheuse. Je frotte mes cheveux, fort, fort, fort.",
   "Je m’installe sur le canapé avec mon crayon et mon cahier, pour noter les mots que je trouve beaux.",
   "J’ouvre le livre et je regarde les images. Je vois un grand dinosaure qui mange des feuilles dans une forêt.",
   "Maman s’assoit à côté de moi, avec une tasse de thé. Elle me fait une petite place sous la couverture.",
   "Je me débrouille bien : je lis à voix haute. Quand un mot est difficile, je le découpe en petits morceaux.",
   "Maman est fière de moi. Elle me dit qu’elle voit le film dans sa tête, juste en m’écoutant.",
   "Je dis bonne nuit à maman : demain, j’y retourne ! J’ai déjà choisi mon prochain livre sur les volcans."
  ],
  ref: "Un livre, deux livres, trois livres, je lis, je lis, je lis, et dans ma tête, un film se déroule !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je vais ?",
   quand: "Quand est-ce que j’y vais ?",
   quoi: "Combien de livres est-ce que j’emprunte ?"
  },
  sub: {
   ask: "Dans « Il arrive et je monte dedans », qui est « il » ?",
   rep: "l’autobus"
  },
  practice: [
   [
    "bi",
    "bli",
    "o",
    "thè",
    "que"
   ],
   [
    "di",
    "no",
    "sau",
    "res"
   ],
   [
    "bi",
    "bli",
    "o",
    "thé",
    "cai",
    "re"
   ],
   [
    "é",
    "ta",
    "gè",
    "re"
   ],
   [
    "em",
    "prun",
    "te"
   ],
   [
    "im",
    "per",
    "mé",
    "a",
    "ble"
   ],
   [
    "au",
    "to",
    "bus"
   ],
   [
    "trem",
    "pée"
   ],
   [
    "ser",
    "viet",
    "te"
   ],
   [
    "es",
    "ca",
    "beau"
   ]
  ],
  mot: {
   mot: "emprunte",
   sens: "prend un livre pour le rapporter plus tard"
  }
 },
 bateau: {
  s: [
   "Je m’appelle [[Tom|qui]]. [[Un matin d’été|quand]], je fabrique un bateau de pirate. J’ai les ciseaux, la colle et plein d’idées dans la tête.",
   "Je le fais avec une [[boîte de carton|quoi]] que papa m’a donnée. Je la découpe, je la plie, je la colle.",
   "Je le décore avec des autocollants brillants, des étoiles, un crâne de pirate et même un petit drapeau noir.",
   "Je suis fier de mon bateau. Je le montre à tout le monde dans la maison, même au chat.",
   "Je cours jusqu’à la [[rivière|ou]] avec mon bateau sous le bras. L’herbe est haute, et les sauterelles sautent partout.",
   "Je le pose doucement sur l’eau, en retenant mon souffle. Il tangue un peu, puis il se stabilise.",
   "Il flotte et se balance, comme un vrai bateau de capitaine. Je suis aussi content que si j’avais gagné un prix.",
   "Le courant l’emporte doucement. Il avance tout seul, tout droit, sans bruit, comme s’il savait où aller.",
   "Je le suis le long de la rive, en marchant sur les cailloux et les racines. Je ne le quitte pas des yeux.",
   "Un canard nage à côté de lui, avec ses petits canetons derrière. Ils font couac, couac, couac, en chœur.",
   "Une libellule se pose sur la voile. Elle fait une petite pause, puis elle repart vers les roseaux.",
   "Il passe sous un petit pont de pierre. Il disparaît un instant, puis il ressort de l’autre côté.",
   "Une grenouille saute dessus : surprise ! Elle s’installe à l’avant, comme un vrai capitaine, et elle me regarde.",
   "Il s’arrête dans les roseaux, coincé entre deux tiges. Il ne bouge plus, et je commence à m’inquiéter.",
   "Je le récupère avec une branche, en me penchant très prudemment. Il est un peu mouillé, mais bien entier.",
   "Je rentre chez moi : quelle belle aventure ! Ce soir, je vais dessiner la carte de ma rivière."
  ],
  ref: "Vogue, vogue, mon bateau, vogue sur l’eau, vogue jusqu’au bout du monde !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que je pose mon bateau ?",
   quand: "Quand est-ce que je fabrique mon bateau ?",
   quoi: "Avec quoi est-ce que je fais mon bateau ?"
  },
  sub: {
   ask: "Dans « Il flotte et se balance », qui est « il » ?",
   rep: "le bateau"
  },
  practice: [
   [
    "ba",
    "teau"
   ],
   [
    "fa",
    "bri",
    "que"
   ],
   [
    "car",
    "ton"
   ],
   [
    "ci",
    "seaux"
   ],
   [
    "au",
    "to",
    "col",
    "lants"
   ],
   [
    "ba",
    "lan",
    "ce"
   ],
   [
    "cou",
    "rant"
   ],
   [
    "li",
    "bel",
    "lu",
    "le"
   ],
   [
    "ro",
    "seaux"
   ],
   [
    "a",
    "ven",
    "tu",
    "re"
   ]
  ],
  mot: {
   mot: "courant",
   sens: "l’eau de la rivière qui avance"
  }
 },
 orage: {
  s: [
   "Je m’appelle [[Chloé|qui]]. [[Cette nuit|quand]], un gros orage éclate au-dessus du [[village|ou]]. Le vent secoue les arbres et la fenêtre tremble.",
   "Je me cache sous ma couverture, jusqu’au nez. Mon cœur bat vite, vite, comme un petit tambour.",
   "Mon chien [[Rex|quoi]] vient se coucher sur mes pieds. Il est lourd, il est chaud, et il sent un peu le foin.",
   "Je me sens déjà mieux. Je respire doucement, comme maman me l’a appris, par le nez et par la bouche.",
   "Un éclair illumine ma chambre. Pendant une seconde, tout devient blanc, même mes jouets sur l’étagère.",
   "Je sursaute, puis je compte : un, deux, trois. Ça veut dire que l’orage est encore loin de moi.",
   "Le tonnerre gronde au loin, boum, boum, boum, comme un gros ours qui marche sur le toit.",
   "Rex me lèche la main, avec sa langue toute rose. Il me dit que tout va bien, sans parler.",
   "J’allume ma veilleuse. La chambre devient toute douce, avec une lumière jaune qui danse sur le mur.",
   "J’écoute la pluie sur la fenêtre. Elle fait ploc, ploc, ploc, un petit concert pour moi toute seule.",
   "Rex ronfle tout doucement et je soupire. Je trouve que c’est la plus belle musique de la nuit.",
   "Je souris : la pluie est une berceuse. Elle me raconte une histoire dont je connais déjà la fin.",
   "Petit à petit, elle se calme. Les gouttes sont de plus en plus petites, de plus en plus lentes.",
   "Le tonnerre s’éloigne vers la montagne, boum, boum, puis plus rien. Seulement le silence et la nuit.",
   "Je ferme les yeux, bien au chaud. Mon corps devient lourd, mes pensées deviennent molles et lentes.",
   "Je m’endors avec lui à mes pieds. Demain matin, je lui raconterai que je n’ai plus peur de l’orage."
  ],
  ref: "Boum, boum, tonnerre, boum, boum, je n’ai plus peur, Rex est près de mon cœur !",
  ask: {
   qui: "Dans cette histoire, qui est « je » ?",
   ou: "Où est-ce que l’orage éclate ?",
   quand: "Quand est-ce que l’orage éclate ?",
   quoi: "Comment s’appelle mon chien ?"
  },
  sub: {
   ask: "Dans « elle se calme », qui est « elle » ?",
   rep: "la pluie"
  },
  practice: [
   [
    "o",
    "ra",
    "ge"
   ],
   [
    "cou",
    "ver",
    "tu",
    "re"
   ],
   [
    "é",
    "clair"
   ],
   [
    "il",
    "lu",
    "mi",
    "ne"
   ],
   [
    "ton",
    "ner",
    "re"
   ],
   [
    "veil",
    "leu",
    "se"
   ],
   [
    "ber",
    "ceu",
    "se"
   ],
   [
    "res",
    "pi",
    "re"
   ],
   [
    "mon",
    "ta",
    "gne"
   ],
   [
    "tam",
    "bour"
   ]
  ],
  mot: {
   mot: "veilleuse",
   sens: "une petite lumière qui reste allumée la nuit"
  }
 }
});
