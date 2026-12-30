# Globe : une ligne du temps pour les 41 lieux — 30 décembre 2026 (America/Toronto)
- Demande du parent : « fais pareil pour toutes les lignes du temps ».
- Livré (branche lignes-pour-tous) : les 24 lieux qui n'avaient pas de ligne du temps en ont une (plages : Seychelles, Whitehaven, Bora Bora, Maldives, Navagio, Noronha, Grace Bay, Madeleine; nature : Niagara, Grand Canyon, Fuji, Uluru, Serengeti, Galápagos, Amazonie, Everest, Arctique, Angkor, Venise; Québec : Gaspé, Tadoussac, Grosse-Île, L'Anse aux Meadows, Wendake) : 101 événements de plus, 241 au total, tous avec défilement automatique, voix, bouton de vitesse; 232 ont une image (photo du lieu sinon). Faits repris des textes déjà vérifiés par recherche.
- Non confirmé par la recherche (repris du texte précédent) : Seychelles (1770, 1814, 1976, granit de 750 millions d'années), Maldives (islam en 1153), Whitehaven (Cook le 3 juin 1770), Niagara (centrale Adam Beck, 1922), Venise (carnaval relancé en 1979).
- Narration : 101 nouveaux clips (≈ 14 000 caractères, ≈ 0,2 $); catalogue 2 974 clips, 331 598 caractères (limites 3 200 / 420 000). À VÉRIFIER après fusion : `/audio/status.json` (generated ≈ 101).
- Preuves : suite complète 0 échec; Chromium : 41 lieux, 241 événements, aucune image cassée, 0 erreur.

# Globe : vitesse de lecture réglable (1×, 1,2×, 1,4×, 1,6×) — 30 décembre 2026 (America/Toronto)
- Demande du parent : « ta lecture est trop lente, pas assez naturelle ».
- Livré (branche vitesse-lecture) : bouton « ⏩ 1,2× » dans la carte du lieu (entre « Chapitre précédent » et « Chapitre suivant ») et dans la ligne du temps : change la vitesse de TOUTES les lectures (chapitres, événements, carte des nations) sans changer la hauteur de la voix; défaut 1,2×, choix gardé sur l'appareil (localStorage « globe-vitesse »); la voix de l'appareil suit la même vitesse. Aucun coût.
- Reste à décider avec le parent : régénérer les enregistrements avec une consigne plus naturelle (moins théâtrale, rythme de conversation, débit 1,0 au lieu de 0,92) : ≈ 150 000 caractères ≈ 2,3 $ (tout le globe). Non fait sans accord.
- Preuves : suite complète 0 échec; Chromium : le bouton fait le tour des 4 vitesses, valeur mémorisée après rechargement, 0 erreur. Le changement de vitesse sur de vrais MP3 n'a pas pu être écouté; non testé sur iPad (Safari conserve la hauteur par défaut).

# Globe : ligne du temps automatique avec voix et images par événement — 30 décembre 2026 (America/Toronto)
- Demande du parent (vue sur PC, capture d'écran) : faire défiler la ligne du temps automatiquement et montrer des images selon la date de l'événement ou du sujet.
- Livré (branche timeline-auto) : (1) « ▶ Faire défiler » lit maintenant chaque événement à voix haute (voix de conteuse; voix de l'appareil sinon), attend 1,5 s, puis passe au suivant, jusqu'à la fin; pause en recliquant, en changeant d'événement ou de lieu. Sans voix disponible, passage automatique après ≈ 7 à 8 s. (2) Image à côté du texte pour 131 des 140 événements : image propre à l'événement quand on en a une (ex. 1021 L'Anse aux Meadows, 1534 Gaspé, 1608 Champlain, 1642 première église de Ville-Marie, 1663 filles du roi, 1701 traité, 1755 déportation, 1759 mort de Wolfe, 1837 Saint-Eustache, 1847 Grosse-Île, 1867 Pères de la Confédération, 1885 dernier clou, 1967 Habitat 67, 1976 Stade olympique, 1871 destruction de la porte Saint-Louis; Eiffel : projet de 1884, fondations de 1887, affiche de 1889; Liberté : torche de 1876), sinon la photo du lieu; aucune image par défaut pour « Notre pays » (trop de sujets). Légende et crédit sous l'image. 9 nouvelles images d'époque ou photos (CC BY-SA 3.0 ou domaine public, auteur et licence lus sur Wikipédia via Playwright; crédits dans `CREDITS.md`). (3) La carte du lieu se retire pendant la ligne du temps (évite le chevauchement vu sur la capture du parent).
- Preuves : suite complète 0 échec; Chromium (1366×768 et 768×1024) : image présente et chargée, avance automatique d'un événement à l'autre, pause, retour de la carte, 0 erreur de script. La lecture à voix haute en continu n'a pas pu être testée avec de vrais enregistrements (audio bloqué dans le test). Non testé : iPad (lecture automatique d'un fichier audio après le premier clic : devrait être permise, car le même lecteur est réutilisé).
- Voix : aucun texte nouveau (les 140 événements étaient déjà dans le catalogue).
- Prochaine action : le parent essaie sur son PC et dit si la durée par événement (≈ 12 à 20 s avec voix) convient.

# Globe : passe « professeur d'histoire » finale + lecture des lignes du temps et de la carte des nations — 30 décembre 2026 (America/Toronto)
- Demande du parent : raconter tout le contenu de façon passionnante, comme un professeur d'histoire (accord pour ≈ 0,5 à 0,6 $ de voix).
- Livré (branche passe-professeur) : (1) 22 chapitres récents réécrits en récit oral avec accroche (Gaspé, Tadoussac, Grosse-Île, L'Anse aux Meadows, Wendake : 4 chapitres chacun; Grande Paix de 1701; remparts du Vieux-Québec). (2) Les 2 chapitres les plus longs du Vieux-Québec coupés en 4 chapitres plus courts : « Les remparts » (jusqu'en 1759), « La Citadelle », « Les portes et les démolitions », « Lord Dufferin sauve les remparts »; plus long chapitre du globe : 845 caractères (avant : 1 427); les photos suivent (Citadelle, gravure de 1871, porte Saint-Jean). (3) Bouton « 🔊 Écouter » dans la ligne du temps (140 événements, texte « année. titre. texte ») et dans la carte du temps des nations (6 époques) : lecture par la voix de conteuse (enregistrements générés au déploiement), voix de l'appareil sinon; s'arrête au changement d'événement ou de lieu.
- Correction de contenu : « Meadows » : on voit les bosses des huit bâtiments d'origine et des maisons reconstruites (avant : « huit bâtiments reconstruits »); fuseau de L'Anse aux Meadows : « laisse penser que des femmes faisaient partie du groupe » (hypothèse, plus affirmatif).
- Narration : ≈ 150 nouveaux clips (≈ 40 000 caractères, ≈ 0,6 $); catalogue 2 873 clips, 322 916 caractères (limites 3 200 / 420 000). À VÉRIFIER après fusion : `/audio/status.json` (generated ≈ 150).
- Réserves : le ton « passionnant » est mon jugement, aucune écoute faite; à faire écouter par le parent. Les textes des événements de la ligne du temps restent courts et factuels (lus tels quels). Non testé : iPad.
- Preuves : suite complète 0 échec; Chromium : 12 chapitres au Vieux-Québec, bouton d'écoute (état « Stop », retour à « Écouter » au changement d'événement), 0 erreur.

# Globe : portes et démolitions des remparts du Vieux-Québec + photos — 30 décembre 2026 (America/Toronto)
- Demande du parent : « oui » (chercher les portes Saint-Louis et Saint-Jean et l'histoire des démolitions) « et photos ».
- Livré (branche portes-remparts) : nouveau chapitre « Les portes et les démolitions » (page officielle de la Ville de Québec et de Parcs Canada, lues dans le navigateur Playwright) : cinq portes étroites verrouillées la nuit; porte Saint-Jean du XVIIe siècle déplacée vers 1770; départ des troupes britanniques en 1871, porte Saint-Louis démolie en premier, trois portes sur cinq suivent; lord Dufferin (gouverneur général en 1872) arrête les démolitions avec l'architecte irlandais William Lynn; reconstruction de la porte Saint-Louis en 1878 (mêmes pierres), porte Kent; porte Saint-Jean actuelle de 1939; quatre portes subsistent; 4,6 km de remparts. Chapitre « Les remparts et la Citadelle » précisé (1690 : onze redoutes; 1716 : proposition de Chaussegros de Léry; 1720 : début des travaux, arrêtés par une crise; 1745 : reprise après Louisbourg; Montcalm affronte les Britanniques en terrain ouvert). Ligne du temps : +6 événements. 3 sources de plus. 3 photos : gravure de la destruction de la porte Saint-Louis (L'Opinion publique, 1871, domaine public), la Citadelle vue du ciel (Musée Royal 22e Régiment, domaine public), la porte Saint-Jean (Eric Fortin, CC BY-SA 3.0).
- Confirmé : fortifications lieu historique national en 1948 (page officielle de Parcs Canada en anglais; une autre page française des résultats disait 1957, non retenue).
- Divergences de sources non tranchées : date de la porte Saint-Louis actuelle (1878 selon la Ville, jusqu'à 1881 selon Parcs Canada), porte Kent (1878 ou 1879). Le texte dit « en 1878 on reconstruit… » (début des travaux selon la Ville).
- Non confirmé (non écrit) : rôle de Wellington, 22e Régiment à la Citadelle, rôle de Baillairgé.
- Preuves : suite complète 0 échec. Voix : 2 textes à régénérer (≈ 0,03 $).

# Globe : remparts et Citadelle du Vieux-Québec — 30 décembre 2026 (America/Toronto)
- Question du parent : quel monument protégeait la ville en cas d'attaque, en quelle année, et son histoire.
- Livré (branche citadelle) : nouveau chapitre « Les remparts et la Citadelle » du Vieux-Québec (recherche web : Parcs Canada, Encyclopédie canadienne, Ville de Québec) : défenses de 1608; première enceinte vers 1690 (11 redoutes et palissades); enceinte de maçonnerie de 1745 (Chaussegros de Léry, Beauharnois); sièges de 1760 et 1775-1776; Citadelle bâtie de 1820 à 1831 (Durnford, Royal Engineers), résidence du gouverneur général depuis 1872, fortifications lieu historique national en 1948. Ligne du temps (+5 événements) et 5 sources ajoutées. Voix : 1 texte (≈ 0,02 $).
- Non confirmé par la recherche (non écrit) : rôle de Wellington, portes Saint-Louis et Saint-Jean, démolition d'une partie des remparts vers 1870, 22e Régiment.
- Preuves : suite complète 0 échec.

# Globe : images d'époque et sources de Wendake et Fernando de Noronha — 30 décembre 2026 (America/Toronto)
- Demande du parent : « fais tout, l'un après l'autre » (images d'époque, sources de Wendake et de Fernando de Noronha).
- Livré (branche images-epoque) : (1) 8 images d'époque (tableaux et document, domaine public, via le navigateur Playwright; auteur et statut lus sur la page du fichier) en 1280×800 ou 800×500 selon l'original : Champlain arrive à Québec (G. A. Reid, 1909), L'arrivée des filles du roi (C. W. Jefferys), traité de la Grande Paix de 1701 (signatures par pictogrammes), déportation des Acadiens à Grand-Pré (George Craig), La mort du général Wolfe (Benjamin West), Les Pères de la Confédération (Robert Harris, photographié par James Ashfield, BAC), Conquête de Mexico (anonyme, XVIIe s.), Toussaint Louverture (Girardin). Elles illustrent les chapitres Cartier-et-Champlain, Nouvelle-France, Grande Paix, Acadie, Grand changement et Naissance du Canada de « Notre pays », « L'arrivée des Européens » du Mexique, « La liberté » d'Haïti, et deux chapitres du Vieux-Québec. (2) Sources ajoutées pour Wendake (Encyclopédie canadienne, Parcs Canada) et Fernando de Noronha (EBSCO, New World Encyclopedia, Wikipédia); les 41 lieux ont maintenant des sources.
- CORRECTION d'erreur : Baía do Sancho/Fernando de Noronha : je disais que le pénitencier avait fonctionné jusqu'en 1957 (non confirmé : les sources parlent d'un pénitencier bâti à la fin du XVIIIe siècle et d'une administration militaire jusqu'en 1988); texte corrigé. Wendake : texte précisé (Huronie quittée en 1649-1650, ≈ 500 personnes, Jeune-Lorette vers 1697, ≈ 5 700 membres).
- NON CONFIRMÉ par la recherche : le nom et la visite de la maison longue « Onhoüa Chetek8e » de Wendake (texte écrit de mémoire).
- NON FAIT : portrait de Cartier (la reproduction sur Commons est sous licence CC BY-SA dont je n'ai pas pu confirmer l'auteur : non publié); images d'époque pour les autres lieux du monde.
- Preuves : suite complète 0 échec; Chromium : 41 lieux sans image cassée. Voix des 2 textes modifiés à régénérer (≈ 0,03 $). Non testé : iPad.
- Prochaine action : relecture des faits par un adulte; test iPad.

# Globe : photos pour tous les lieux (navigateur Playwright) — 30 décembre 2026 (America/Toronto)
- Demande du parent : « va les chercher sur le web en haute résolution » puis « le skill Playwright sert à aller chercher les pages qui ne s'ouvrent pas ».
- Méthode : l'API de Wikimedia reste bloquée (429, limite de débit par adresse), mais les PAGES Wikipédia s'ouvrent dans le navigateur Playwright : lecture de la page « File: » (auteur, licence) et téléchargement de la vignette officielle (1280 ou 960 px) depuis le navigateur. Les sites protégés par Cloudflare (UNESCO, Smithsonian, World History, nma.gov.au, Tour Eiffel…) ne s'ouvrent PAS non plus dans le navigateur (défi « Just a moment », 403) : leurs liens de sources n'ont donc pas été lus. canada.ca et Wikipédia s'ouvrent.
- Livré (branche photos-playwright) : 18 nouvelles photos en 1280×800 (ou 960×600 si l'original est plus petit), chacune avec auteur et licence vérifiés sur la page du fichier : Niagara, Fuji, Uluru, Serengeti, Galápagos, Amazonie, Angkor, Venise, Everest, Grand Canyon, Gaspé (+ chapitre Animaux : rocher Percé), Tadoussac, Grosse-Île, L'Anse aux Meadows (+ chapitre Vikings de Notre pays), Îles de la Madeleine, Nunavut, Maldives (atoll de Baa), Grace Bay (photo de la plage de Turtle Cove, Providenciales : la légende le dit). Wendake réutilise la photo de la place de la nation huronne-wendat. Les 41 lieux ont maintenant une photo. Crédits dans `meridien/photos/CREDITS.md` et dans l'application.
- Réserves : Grace Bay n'a pas de photo de Grace Bay même; Galápagos : licence « CC BY-SA » sans numéro de version (légende de l'auteur reprise); les vignettes sont de 1280 px au plus (pas des originaux de 4 000 px et plus, pour garder l'application légère; ≈ 4 Mo ajoutés). Images d'époque par chapitre : non faites.
- Preuves : suite complète 0 échec; Chromium : 41 lieux, aucune image cassée, photo propre au chapitre Gaspé/Animaux, 0 erreur de script.
- Prochaine action : images d'époque (gravures, tableaux du domaine public) pour les chapitres d'histoire; sources de Wendake et de Fernando de Noronha; relecture par un adulte.

# Globe : sources historiques par lieu — 30 décembre 2026 (America/Toronto)
- Demande du parent : « trouve les références historiques ».
- Livré (branche sources-histoire) : bouton « Sources historiques » dans la carte de chaque lieu (`meridien/sources.js`) : liste de pages consultées (Encyclopédie canadienne, Parcs Canada, UNESCO, National Park Service, Smithsonian, Hérodote, BnF, etc.), liens https ouverts dans un nouvel onglet (`noopener noreferrer`), avec avertissement « à lire avec un adulte ». 39 lieux sur 41 ont des sources (84 liens).
- Honnêteté : ce sont des sources SECONDAIRES (encyclopédies, sites officiels, presse, quelques pages Wikipédia et de tourisme), pas des documents d'archives; elles divergent parfois (nombre de déportés acadiens, bilan de 1759, durée des jeux du Colisée). Les liens viennent des résultats de recherche; vérifiés par requête : 66 répondent 200, 14 refusent les robots (403, sites existants), 1 lien mort corrigé (BnF), 1 retiré (Parcs Canada, délai dépassé). Les pages Wikipédia citées reçoivent un 429 (limite de débit), non vérifiées par requête.
- SANS sources : Baía do Sancho (non recherché) et Wendake (non recherché; texte écrit de mémoire).
- Preuves : suite complète 0 échec; Chromium paysage et portrait : bouton absent pour Wendake, 13 liens sûrs pour Notre pays, 2 pour Pétra, 0 erreur de script ni de CSP. Non testé : iPad.
- Prochaine action : rechercher Wendake et Fernando de Noronha; relecture par un adulte; images.

# Globe : recherche web (3e partie : plages et Fuji) — 30 décembre 2026 (America/Toronto)
- Livré (branche recherche-monde3) : 7 textes corrigés après recherche : Bora Bora (la France ANNEXE l'île en 1888, reine Teriimaevarua III; base américaine fermée le 2 juin 1946 — je disais « protectorat »), Maldives (≈ 1 200 îles pour 300 km² de terre; ≈ 200 habitées et 80 îles d'hôtels), Îles de la Madeleine (origine du nom incertaine; Acadiens installés au XVIIIe siècle, date exacte incertaine), Grace Bay (Lucayens vers 750, disparus vers 1530-1540; sel : 1673 et 1678; Providenciales tranquille jusqu'aux années 1980 — je disais 1960; baleines dans le passage des Îles Turques, près de Grand Turk, pas à Grace Bay; Ponce de León 1512 retiré, non confirmé), Fuji (éruption de 1707-1708, UNESCO le 22 juin 2013, montée de 4 à 8 heures).
- Non confirmé par la recherche mais conservé : Seychelles (1770, 1976, âge du granit), Maldives (islam en 1153, cauris, 5,1 m).
- IMAGES : l'API ET le serveur de fichiers de Wikimedia répondent encore 429 (limite de débit sur cette machine); aucune image ajoutée aujourd'hui.
- Preuves : suite complète 0 échec. Voix à régénérer (≈ 0,1 $).

# Globe : recherche web (2e partie : Uluru, Everest, Arctique, Grand Canyon) — 30 décembre 2026 (America/Toronto)
- Livré (branche recherche-monde2) : 4 textes revus après recherche : Uluru (restitution aux Anangu le 26 octobre 1985, double nom depuis 1993, ascension interdite le 26 octobre 2019), Everest (8 848,86 m, mesure officielle annoncée le 8 décembre 2020), Arctique (expédition Franklin de 129 hommes, Louie Kamookak, épaves retrouvées grâce aux récits inuits), Grand Canyon (Hopi, Cárdenas en 1540, Powell avec neuf hommes et quatre bateaux).
- Recherches faites mais sans changement de texte : Serengeti (migration 1,3 à 1,5 million de gnous; Olduvai est dans la zone de conservation du Ngorongoro; Leakey 1959 non reconfirmé par la recherche), Amazonie (Brésil ≈ 58 à 60 %; date de 1896 du théâtre de Manaus non reconfirmée), Whitehaven (silice ≈ 98 %; Cook non reconfirmé).
- Toujours NON recherchés : Seychelles, Bora Bora, Maldives, Grace Bay, Madeleine, Fuji, détails de Whitehaven. À relire par un adulte.
- Preuves : suite complète 0 échec. Voix à régénérer (≈ 0,1 $).

# Globe : recherche web sur les pays, plages et lieux du monde (1re partie) — 30 décembre 2026 (America/Toronto)
- Demande du parent : exemplaire professeur d'histoire, recherches web, chaque histoire fascinante.
- Livré (branche recherche-monde) : 11 textes revus après recherche pour Mexique (chinampas, cacao comme monnaie, Mictlán et cempasúchil), Cuba (campagne d'alphabétisation de 1961 : plus de 700 000 adultes, ≈ 96 %; colibri 5 à 6 cm), République dominicaine (Alcázar de Colón 1510-1514, cathédrale consacrée en 1511), Haïti (Bois-Caïman 14 août 1791, Toussaint mort au fort de Joux, indemnité de 150 millions de francs-or en 1825), Navagio, Niagara, Angkor, Venise, Galápagos. 
- CORRECTIONS : Navagio : la contrebande n'est qu'une rumeur (équipage blanchi), plage nommée Agios Georgios avant 1980, fermée plusieurs fois par des éboulements (2018, 2022-2024); récit de Mouhot publié en 1864 (et non 1863); Galápagos : tout premier site de la Liste du patrimoine mondial; Niagara 1848 : plus d'une journée (sources 30 à 40 h); Venise : origine de la gondole noire incertaine; population de Tenochtitlan très débattue.
- NON recherchés encore (textes écrits de mémoire) : Whitehaven (Cook/Pentecôte non confirmé), Seychelles, Bora Bora, Maldives, Grace Bay, Madeleine, Grand Canyon, Fuji, Uluru, Serengeti, Amazonie, Everest, Arctique, ainsi que la plupart des détails des 4 pays/plages. À faire.
- Preuves : suite complète 0 échec. Voix des textes modifiés à régénérer (≈ 0,2 $). Non testé : iPad.
- Prochaine action : recherche du reste, relecture par un adulte, images.

# Globe : les 12 monuments enrichis et corrigés après recherche web — 30 décembre 2026 (America/Toronto)
- Demande du parent : exemplaire professeur d'histoire; recherches web; chaque histoire fascinante.
- Livré (branche recherche-monuments) : 25 textes de monuments revus après recherche (Encyclopédie, sites officiels de la tour Eiffel, du Vieux-Québec, de Parcs Canada, Smithsonian, History, Mental Floss, etc.) : Statue de la Liberté (nom officiel, Pulitzer, 25 fenêtres, torche fermée depuis Black Tom), tour Eiffel (lettre des artistes du 14 février 1887, ≈ 1,95 million de visiteurs en 1889, ascenseurs le 26 mai), Colisée (100 jours de jeux, marins de Misène), Grande Muraille (mortier au riz gluant, 21 196 km, 43 721 sites), Pétra (eau, barrages, séisme de 363, urne criblée de balles), Christ Rédempteur (≈ 6 millions de triangles, travaux 1926-1931), Machu Picchu (nom, hypothèse Huayna Picchu), Chichén Itzá (cenote caché découvert en 2015, écho du quetzal débattu), Taj Mahal (légendes du Taj noir et des mains coupées : sans preuve), Gizeh (journal de Merer, plus vieux papyrus), Acropole (Morosini 1687, marbres vendus en 1816, optique débattue), Vieux-Québec (Citadelle, tour Frontenac 1924). Lignes du temps ajustées.
- CORRECTIONS d'erreurs de mes textes précédents : « visage de la statue inspiré de la mère de Bartholdi » (non confirmé, retiré); « cent vingt mille donateurs » (plutôt plus de cent mille); Christ Rédempteur : « neuf ans de travaux (1922-1931) » faux (1926-1931); « un doigt abîmé par la foudre en 2014 » non confirmé (retiré); nombre d'arbres de Tijuca adouci; marbres d'Elgin achetés en 1816 (et non 1817); Colisée « 80 jours » corrigé en cent jours de jeux; optique du Parthénon présentée comme théorie débattue.
- Non confirmé par la recherche mais conservé : village des ouvriers de Gizeh (boulangeries, brasseries), général Qi Jiguang. 
- Preuves : suite complète 0 échec. Voix des textes modifiés à régénérer (≈ 0,3 $). Non testé : iPad.
- Prochaine action : même recherche pour les autres lieux (Caraïbes, plages, nouveaux lieux du monde); images.

# Globe : histoires du Québec enrichies après recherche web — 30 décembre 2026 (America/Toronto)
- Demande du parent : agir en excellent professeur d'histoire; faire des recherches web et rendre chaque histoire fascinante.
- Livré (branche recherche-quebec) : recherches web (Encyclopédie canadienne, Parcs Canada, Hérodote, Musée de l'histoire, Pointe-à-Callière, ville de Montréal, revues Cap-aux-Diamants) sur le Québec; textes réécrits avec détails vérifiés : croix de Cartier (≈ 9 m, Donnacona mécontent, deux fils emmenés), hiver 1608-1609 (plus de la moitié des hommes morts du scorbut), filles du roi (≈ 800, dot de 100 livres, 4 sur 5 mariées en 6 mois, ≈ 4 500 enfants), NOUVEAU chapitre « La Grande Paix de Montréal (1701) » (39 nations, ≈ 1 300 délégués, Kondiaronk mort le 2 août, wampums), Acadie (≈ 10 000 déportés, Cajuns), plaines d'Abraham (15 à 30 minutes), Patriotes (Saint-Denis 23 novembre 1837; de Lorimier pendu en février 1839), Expo 67 (50 millions de visites, 183 jours). Lignes du temps mises à jour.
- CORRECTIONS d'erreurs de mes textes précédents : L'Anse aux Meadows daté à 1021 (cernes des arbres, étude 2021) et non « vers l'an 1000 »; orphelins irlandais de 1847 : ils gardaient leur nom irlandais (je disais à tort qu'ils prenaient des noms français); Tadoussac : l'hivernage a été abandonné l'année suivante (je disais que presque tous mouraient).
- Preuves : suite complète 0 échec. Chiffres divergents entre sources notés (pertes de 1759, nombre de déportés) : textes sans ces chiffres incertains. Voix des textes modifiés à régénérer (≈ 0,2 $). Non testé : iPad.
- Prochaine action : même recherche pour les 12 monuments puis les autres lieux; images.

# Globe : lignes du temps et Québec d'où on vient — 30 décembre 2026 (America/Toronto)
- Demande du parent : lignes du temps pour montrer les faits par année importante; découvrir le Québec d'où on vient; images en haute résolution; « imager » et rendre chaque histoire plus fascinante après recherche sur le web.
- Livré (branche quebec-temps) : (1) Lignes du temps (`meridien/lignes.js`, bouton « Ligne du temps » dans la carte du lieu) : années cliquables, texte court, le globe se tourne vers l'endroit de chaque événement, bouton « Faire défiler »; Notre pays (26 événements, de « il y a plus de 10 000 ans » à 2021), Vieux-Québec, les 12 premiers lieux, Mexique, Cuba, République dominicaine, Haïti. (2) 5 nouveaux lieux du Québec : Gaspé (croix de Cartier, 1534), Tadoussac (premier poste de traite, 1600), Grosse-Île (Irlandais, 1847), Wendake (nation huronne-wendat), L'Anse aux Meadows (Vikings), 4 chapitres chacun (texte adulte seulement). Le globe compte 41 lieux. Les textes des lignes du temps ne sont pas narrés. Textes des 5 nouveaux lieux écrits de mémoire, SANS recherche web : à relire/vérifier.
- Narration : 20 nouveaux textes (≈ 0,3 $).
- Preuves : suite complète 0 échec; Chromium paysage et portrait : ligne du temps de Notre pays (26 événements), 3 « Après » avancent à 1534, changement de lieu, Gaspé à 4 chapitres sans bouton de ligne, aucune erreur de script. Non testé : iPad.
- EN ATTENTE (images) : l'API de Wikimedia répond 429 (limite de débit sur cette machine) depuis des heures; aucune nouvelle image n'a pu être récupérée. Manquent : photos des 11 lieux du monde, Maldives, Grace Bay, Madeleine, des 5 lieux du Québec, et les images d'époque par chapitre. Publier en 1600×1000 avec auteur et licence.
- Prochaine action : recherche web pour enrichir chaque histoire (faits vérifiés, anecdotes), puis images.

# Globe : textes réécrits pour être racontés à voix haute — 30 décembre 2026 (America/Toronto)
- Demande du parent : rendre les histoires plus fascinantes à écouter (accord pour ≈ 1,5 à 2 $ de voix).
- Livré (branche recit-oral) : les 227 textes adultes des 36 lieux réécrits comme un récit oral : accroche au début, phrases courtes et longues mélangées, détails concrets, mots simples, nombres écrits en lettres, aucune phrase de résumé; faits conservés (dates et chiffres repris des textes précédents). Longueur 257 à 669 caractères (≈ 97 000 en tout). Les textes « enfants » sont inchangés et inutilisés.
- Méthode : principes d'écriture seulement (l'outil humanizer-kit sert à contourner des détecteurs d'IA et n'a pas été appliqué tel quel).
- Narration : les 227 textes sont régénérés au prochain déploiement en voix de conteuse (≈ 1,5 $). À VÉRIFIER après fusion : `/audio/status.json` (generated ≈ 227).
- Preuves : suite complète 0 échec. Faits écrits de mémoire; à relire par un adulte. Non testé : écoute sur iPad.
- Prochaine action : le parent écoute 2 ou 3 histoires et dit si le ton lui plaît; photos manquantes à ajouter dès que Wikimedia répond.

# Globe : un seul mode (adulte) et lecture plus claire — 30 décembre 2026 (America/Toronto)
- Demande du parent : revoir l'apparence éducative et n'avoir qu'un seul mode pour les histoires, le mode adulte.
- Livré (branche mode-unique) : plus de bascule Enfants/Adultes : le globe affiche et lit uniquement le texte « adulte » (les textes « enfants » restent dans `stories.js` mais ne sont plus affichés; leurs enregistrements restent publiés et inutilisés). Texte découpé en petits paragraphes de 2 à 3 phrases; boutons « Chapitre précédent / suivant » (collés en bas de la carte); chapitres sur une seule rangée défilante (13 chapitres tiennent); carte plus haute (62 % de l'écran en paysage, 42 % en portrait) pour plus de texte; ouverture d'un lieu au premier chapitre (avant : « Découverte » pour les 12 premiers lieux); voix de secours de l'appareil plus lente (0,92).
- Hypothèse à confirmer par le parent : « un seul mode adulte » = garder le texte adulte seulement (réversible : remettre `.voice` visible et `mode`).
- Preuves : suite complète 0 échec; Chromium paysage et portrait : paragraphes, chapitre suivant/précédent, 0 erreur. Non testé : iPad.
- Prochaine action : le parent essaie; si le texte « adulte » est trop difficile pour Mely-Ann (6 ans), prévoir une version intermédiaire.

# Globe : carte du temps des nations autochtones + correction du « Plan des rues » — 29 décembre 2026 (America/Toronto)
- Demande du parent : cibler l'endroit avec une carte espace-temps des Algonquiens et des Iroquoiens.
- Livré (branche carte-nations) : sur « Notre pays : le Québec », bouton « Carte du temps : les nations autochtones » : ouvre la carte (région du Saint-Laurent et des Grands Lacs) avec une ligne du temps à 6 époques (vers 1500, 1535 Cartier, 1608 Champlain, vers 1650 les guerres, 1701 Grande Paix de Montréal, aujourd'hui). Zones approximatives en orange (Algonquiens : Innus, Cris, Algonquins, Atikamekw, Mi'gmaq, Malécites, Abénakis, Anishinaabeg) et turquoise (Iroquoiens : Iroquoiens du Saint-Laurent, Hurons-Wendat, Haudenosaunee), communautés actuelles en points; lecture automatique; avertissement « carte approximative ». Données dans `meridien/nations.js`.
- Correction d'un DÉFAUT de la livraison « Rues » (PR 209) : le fond « Plan des rues » (CARTO) affichait « API KEY REQUIRED » (le service exige maintenant une clé). Remplacé par Esri World Street Map (même hôte déjà autorisé); `basemaps.cartocdn.com` retiré de `img-src` dans `vercel.json`.
- Preuves : suite complète 0 échec; Chromium avec vraie CSP : paysage et portrait, 6 époques, retour au globe, 0 erreur. NON testé : iPad/Safari. Les positions et rayons des zones sont des estimations pédagogiques (à relire par un adulte / à valider avec les nations concernées si on veut plus de précision).
- Non fait : narration des textes de la carte; images d'époque.
- Prochaine action : parent essaie; ajouter les photos manquantes dès que Wikimedia répond.

# Globe : 11 nouveaux lieux à découvrir — 29 décembre 2026 (America/Toronto)
- Demande du parent : « tu as sûrement beaucoup plus de choses à découvrir dans le monde ».
- Livré (branche lieux-monde) : 11 nouveaux lieux, chacun avec 4 chapitres (À quoi ça ressemble, Son histoire, Animaux et nature, Le saviez-vous?) en version enfants et adultes : Chutes Niagara, Grand Canyon, Mont Fuji, Uluru, Serengeti et Kilimandjaro, Îles Galápagos, Forêt amazonienne, Angkor Wat, Venise, Mont Everest, Nunavut et Arctique canadien. Le globe compte 36 lieux, 454 textes (≈ 162 000 caractères).
- Narration : 88 nouveaux textes en voix de conteuse au prochain déploiement (≈ 0,6 $). Catalogue : 2 752 clips (limite 3 200 / 420 000 caractères).
- Preuves : suite complète 0 échec. À VÉRIFIER après fusion : `/audio/status.json` (generated = 88). Faits écrits de mémoire; à relire par un adulte. Non testé : iPad.
- EN ATTENTE : AUCUNE PHOTO pour ces 11 lieux (ni pour Maldives, Grace Bay, Îles de la Madeleine, chapitre Vikings) : l'API de Wikimedia répond 429 (limite de débit) depuis des heures sur cette machine; pages d'images déjà repérées pour 8 des 11 lieux (Niagara, Fuji, Uluru, Serengeti, Galápagos, Amazonie, Venise, Everest). Il faut récupérer auteur et licence avant publication (ne rien publier sans crédit).
- Prochaine action : retenter la récupération des photos (une requête groupée espacée), ajouter les crédits, publier.

# Globe : les 12 premiers lieux enrichis — 29 décembre 2026 (America/Toronto)
- Demande du parent : améliorer les histoires déjà existantes et la narratrice, version enfants et adultes.
- Livré (branche enrichir-12) : pour Statue de la Liberté, tour Eiffel, Colisée, Grande Muraille, Pétra, Christ Rédempteur, Machu Picchu, Chichén Itzá, Taj Mahal, Pyramides de Gizeh, Acropole, Vieux-Québec : une ou deux phrases ajoutées à la fin de chacun des 6 chapitres (enfants plus imagés, adultes plus précis) et 2 nouveaux chapitres (« Des gens célèbres », « Le saviez-vous? »). Textes de départ conservés. 366 textes au total au globe (≈ 133 000 caractères).
- Narration : les 144 textes modifiés et 24 nouveaux sont régénérés au prochain déploiement en voix de conteuse (≈ 1,5 $); garde-fous relevés à 3 200 clips et 420 000 caractères. Catalogue : 2 664 clips.
- Preuves : suite complète 0 échec. À VÉRIFIER après fusion : `/audio/status.json` (generated ≈ 168). Faits écrits de mémoire; à relire par un adulte. Non testé : iPad.
- Prochaine action : nouveaux lieux à découvrir (Niagara, Grand Canyon, Fuji, Uluru, Serengeti, Galápagos, Amazonie, Angkor, Venise, Everest, Arctique…).

# Globe : plages du monde et découverte du Canada — 29 décembre 2026 (America/Toronto)
- Demande du parent : l'enfant adore les photos de lieux du monde : les plus belles plages du monde avec leur histoire; la découverte du Canada et du Québec, les nations autochtones, la colonisation.
- Livré (branche plages-monde) : 8 plages (Anse Source d'Argent, Whitehaven, Bora Bora, Maldives, Navagio, Baía do Sancho, Grace Bay, Îles de la Madeleine) avec 4 chapitres chacune (À quoi ça ressemble, Son histoire, Animaux et nature, Le saviez-vous?); « Notre pays » passe à 13 chapitres : + Les nations autochtones (pourquoi on disait « Indiens », les 11 nations), Les premiers visiteurs (Vikings, Cabot), L'Acadie et la déportation, La colonisation et ses conséquences (Loi sur les Indiens, pensionnats, vérité et réconciliation), Le train et l'Ouest (Métis, Louis Riel). 8 photos (CC BY-SA, domaine public ou Licence Art Libre) avec crédits. 74 nouveaux textes en voix de conteuse au prochain déploiement (≈ 0,5 $); catalogue 2 616 clips / 238 000 caractères (limites 2 700 / 260 000).
- Preuves : suite complète 0 échec; Chromium : 25 lieux, 4 chapitres par plage, photos par chapitre pour Notre pays, 0 erreur. À VÉRIFIER après fusion : `/audio/status.json` (generated = 74).
- En attente : photos des Maldives, de Grace Bay, des Îles de la Madeleine et du chapitre « premiers visiteurs » (Anse aux Meadows) — Wikimedia limitait les requêtes; ces lieux n'ont pas de photo pour l'instant. La photo de Bora Bora est une vue de la Station spatiale; celle de Baía do Sancho montre la baie voisine.
- Limite : les faits sont écrits de mémoire; à relire par un adulte; sujets sensibles (pensionnats) traités simplement.
- Prochaine action : ajouter les 4 photos manquantes; puis enrichir les 12 premiers lieux (si le parent confirme).

# Globe : plus de chapitres, Notre pays et Haïti — 29 décembre 2026 (America/Toronto)
- Demande du parent : pas de quiz; raconter le monde à la hauteur de leur âge, sur notre pays et l'histoire d'où on vient; faire les suggestions A (plus de chapitres), B (histoires plus riches), C (plus de lieux).
- Livré (branche notre-pays) : (A) Mexique, Cuba, République dominicaine passent à 12 chapitres : + Les enfants de là-bas, Personnages célèbres, Légendes et mystères, Fêtes et cuisine, Animaux et nature, Le saviez-vous?. (C) Deux nouveaux lieux : « Notre pays : le Québec » (Montréal; 8 chapitres : premiers habitants, Cartier et Champlain, Nouvelle-France, grand changement 1759-1763, naissance du Canada, d'où on vient (immigration), enfants d'autrefois, aujourd'hui) et Haïti (6 chapitres). 2 photos (domaine public) + crédits. (B) textes plus longs et plus concrets, version enfants courte et imagée, version adultes plus détaillée. Totaux : 17 lieux, 244 textes (≈ 76 000 caractères). Boutons de chapitre plus compacts.
- Narration : 64 nouveaux textes à générer en voix de conteuse au prochain déploiement de production (≈ 0,4 $); garde-fous relevés à 2 700 clips et 260 000 caractères. Catalogue : 2 542 clips.
- Preuves : suite complète 0 échec; Chromium : 8, 6 et 12 chapitres, photo et texte corrects, 0 erreur. À VÉRIFIER après fusion : `/audio/status.json` (generated = 64).
- Limites : les faits sont écrits de mémoire (dates principales vérifiées à la rédaction); à relire par un adulte. Pas d'images d'époque ni de frise du temps (non faits). « D'où on vient » traite l'histoire du Québec et l'immigration; l'histoire propre de la famille n'est pas connue et n'a pas été ajoutée.
- Prochaine action : le parent lit/écoute; dire si l'histoire de la famille (origines) doit s'ajouter, avec ce qu'il souhaite y mettre.

# Globe : voix de conteuse douce — 21 décembre 2026 (America/Toronto)
- Demande du parent : retrouver la voix douce déjà créée dans l'école (« conteuse de livres audio », très douce et veloutée) pour le globe.
- Livré (branche voix-conteuse-globe) : les 180 histoires du globe utilisent maintenant `STORY_INSTRUCTIONS` (voix de conteuse des histoires des sons) à 0,92 au lieu de la consigne de documentaire à 0,95; mêmes 180 textes, catalogue inchangé (2 478 clips), clés des 2 298 autres clips inchangées. Les anciens enregistrements du globe restent publiés jusqu'à ce que les nouveaux soient prêts; coût estimé ≈ 1 $ (génération au déploiement de production).
- À VÉRIFIER après fusion : `/audio/status.json` (`generated` = 180, `ready` = 2 478) puis écoute par le parent. Non testé : lecture sur iPad.

# Accueil : Terre qui tourne et écran de veille — 18 décembre 2026 (America/Toronto)
- Demande du parent : la vraie Terre qui tourne à l'accueil pour entrer dans le globe; et un écran de veille (n'existait pas : jamais créé avant).
- Livré (branche terre-accueil) : (1) le bouton flottant « Le globe » de l'accueil est maintenant une vraie petite sphère (`src/earth-spin.js`, projection de la carte NASA `meridien/earth-mini.jpg` 1024×512, ~63 Ko, un tour en 48 s, 30 images/s, arrêt si l'onglet est caché, fixe si l'appareil demande moins d'animations); toucher ouvre le globe. (2) Écran de veille (`src/veille.js` + mode `/meridien/?veille=1`) : après 5 minutes sans toucher, seulement sur l'accueil, sans son/vidéo en cours, sans enregistrement ni fête de récompense, la Terre tourne lentement avec le vrai soleil, la nuit avec lumières des villes, date/heure du Québec; un toucher (après 0,8 s) ramène à l'accueil. Aucune donnée d'enfant, aucun réseau ajouté.
- Preuves : suite complète 0 échec; Chromium : la sphère de l'accueil change d'image dans le temps, mode veille affiche la Terre seule, le toucher revient à `/`, 0 erreur. NON testé : iPad/Safari réel, fluidité de la petite sphère sur l'iPad.
- Limite : délai de 5 minutes fixé dans le code (`armVeille`), pas de réglage dans l'espace parent; le tuile « Le globe » dans « Écouter et découvrir » garde son icône fixe.
- Prochaine action : le parent essaie sur l'iPad (laisser l'accueil 5 min); ajuster le délai ou ajouter un réglage au besoin.

# Globe : Terre plus réaliste — 18 décembre 2026 (America/Toronto)
- Constat du parent : « la résolution et le réalisme de la terre pas terrible ».
- Livré (branche terre-realiste) : carte de base remplacée par NASA Blue Marble Next Generation (photographique, océans profonds; ancienne : relief ombré à océans bleu vif), même taille 4096×2048 (~1 Mo), détail NASA aux niveaux 4 à 7 pris sur la même couche; shader : océans enrichis en bleu, reflet du soleil sur la mer (du côté jour), atmosphère (liseré bleu sur le bord et halo autour du globe, plus fort du côté du soleil). Correction d'un défaut de la PR précédente : le bouton « Rues » avait une police trop grande (règle CSS plus spécifique ailleurs).
- Preuves : suite complète 0 échec; Chromium avec vraie CSP : globe entier, zoom sur l'Italie avec 35 tuiles NASA, 0 erreur. NON testé : iPad/Safari réel.
- Limite : la résolution native de cette couche NASA est ~500 m par pixel; pour voir plus fin que cela, utiliser « Rues » (satellite Esri). Essai de nuages réels abandonné (image du jour trop bruitée : bandes de capteur, glace prise pour des nuages).
- Prochaine action : le parent regarde le rendu sur l'iPad; si encore insuffisant, préciser ce qui manque (couleurs, netteté en zoom moyen, nuages, relief).

# Globe : belle voix de la narratrice — 18 décembre 2026 (America/Toronto)
- Demande du parent : la voix du globe était moins belle qu'ailleurs; accord explicite « Oui » (≈ 1 $ de crédits OpenAI) pour générer les enregistrements.
- Livré (branche voix-globe) : les 180 textes du globe (15 lieux × 6 chapitres × enfants/adultes, ≈ 51 000 caractères) ajoutés au catalogue de narration (`ops/narration-catalog.mjs`, voix Coral, consigne « narratrice de documentaire », débit .95); garde-fous relevés de 2300 à 2600 clips et de 150 000 à 200 000 caractères (`generate-narration.mjs` + 2 tests). Le globe lit le manifeste `/audio/manifest.json` et joue le MP3 du texte affiché; sinon retombe sur la voix de l'appareil. Aucune clé ni donnée d'enfant ajoutée; clés de cache des anciens clips inchangées (aucune régénération).
- Preuves : suite complète 0 échec; catalogue 2 478 clips, 180 nouveaux, fichiers distincts. À VÉRIFIER après fusion : le build de production génère les clips (statut `/audio/status.json`), puis écoute sur l'iPad. Non testé : lecture audio sur iPad/Safari réel.
- Prochaine action : confirmer que `/audio/status.json` indique `ready` avec les 2 478 clips; le parent écoute « Écouter l'histoire ».

# Globe : zoom jusqu'aux rues (carte satellite) — 18 décembre 2026 (America/Toronto)
- Demande du parent : en zoomant, voir la terre et les rues (comme Google Earth), avec le jour/la nuit.
- Livré (branche rues-satellite) : bouton « Rues » (ou zoomer au maximum sur le globe) ouvre une vue carte (`meridien/carte.js`, canvas 2D, déplacement au doigt, pincer, molette, +/−, retour « Le globe » ou Échap) centrée sur la vue du globe; deux calques : Satellite (Esri World Imagery, maisons visibles jusqu'à ~z18) et Plan des rues (OpenStreetMap via CARTO). Crédits affichés selon le calque. Assombrissement selon la hauteur réelle du soleil au centre (« voir un jour passer » fonctionne aussi dans cette vue) avec message : la nuit, les images sont prises de jour, on ne voit pas les maisons éclairées.
- `vercel.json` : seul changement = deux hôtes ajoutés dans `img-src` : `https://server.arcgisonline.com` et `https://basemaps.cartocdn.com` (aucun script/connexion ajouté). Ces fournisseurs voient l'adresse IP de l'appareil (pas de référent ni d'identifiant).
- Preuves : suite complète 0 échec; Chromium avec la vraie CSP et de vraies tuiles : ouverture par bouton et par zoom au maximum, Havane et Paris à l'échelle des rues, bascule de calque, nuit, retour au globe, 0 erreur. NON testé : iPad/Safari réel.
- Réserve à valider par le parent : conditions d'usage des images Esri (usage gratuit sans clé via le service public, avec mention obligatoire; prévu pour un usage familial non commercial). Si Esri bloque ou si le parent préfère, remplacer par Sentinel-2 EOX (CC BY-NC-SA, ~10 m, pas de maisons) en modifiant `CALQUES` dans `carte.js` et l'hôte dans `vercel.json`.
- Limite : certaines régions n'ont pas d'images très détaillées (tuile floue au-delà de leur zoom natif).
- Prochaine action : essai sur l'iPad (globe + Rues + jour/nuit); confirmer aussi si le grain de la moitié est a disparu.

# Globe : soleil réel, jour et nuit — 18 décembre 2026 (America/Toronto)
- Demande du parent : lumière naturelle du soleil, voir où il fait jour/nuit, la nuit voir les lumières.
- Livré (branche soleil-nuit) : position réelle du soleil calculée selon la date/heure (`meridien/sun.js`, précision ~0,1°); le globe est éclairé par ce soleil avec crépuscule doux; côté nuit : carte des lumières de villes NASA Black Marble (VIIRS, domaine public) hébergée avec l'app (`meridien/night.jpg`, 2048×1024, ~130 Ko, aucun réseau ajouté, `vercel.json` non modifié). Boutons « Voir un jour passer » (24 h en 48 s; en vue du globe entier la Terre tourne vers l'est sous le soleil, en gros plan la vue reste sur le lieu) et « Maintenant »; texte : date/heure du Québec et « jour/nuit/crépuscule » au lieu choisi. Paramètre d'essai `?heure=AAAA-MM-JJThh:mm:ssZ`.
- Preuves : suite complète 0 échec (+ `ops/tests/globe-sun.test.mjs`); Chromium : solstice → déclinaison 23,44° et longitude ≈ 0° à midi UTC; nuit sur l'Amérique avec lumières; lecture accélérée avance l'heure; zoom ×20 avec détail NASA sans erreur. NON testé : iPad/Safari réel (nouvelle texture de 2048 et 3e texture dans le shader : si le grain de la moitié est persiste, vérifier ici aussi).
- Limite : les lumières sont celles des villes à ~10 km par pixel, pas des maisons; elles deviennent floues au zoom. Le globe éclaire toujours selon la date réelle (pas de saison choisie).
- Prochaine action : PR C (zoom jusqu'aux rues avec carte satellite).

# Globe : Mexique, Cuba, République dominicaine — 18 décembre 2026 (America/Toronto)
- Demande du parent : l'histoire de ces trois pays, leurs merveilles et leurs plages.
- Livré (branche pays-caraibes) : 3 nouveaux lieux sur le globe (15 en tout), 6 chapitres chacun, version enfants et adultes, en français québécois : premiers peuples, arrivée des Espagnols, indépendance, culture, merveilles, plages. Une photo par chapitre « Les merveilles » et « Les plages » en plus de la photo principale (`photos.js` accepte `chapters`; `showPhoto` choisit selon le chapitre). 9 photos Wikimedia Commons (CC BY-SA ou domaine public), 800×500, crédits dans `meridien/photos/CREDITS.md`. Aucun réseau ajouté.
- Preuves : suite complète 0 échec; build OK; Chromium : photos par chapitre chargées avec le bon crédit (Cuba, Mexique), 0 erreur. Non testé : iPad/Safari réel. Faits historiques écrits de mémoire (dates principales); à relire par un adulte.
- Limite : la photo « plages » du Mexique montre les ruines de Tulum au bord de la mer, pas une plage de sable seule.
- Prochaine action : PR B (soleil réel, jour/nuit avec lumières NASA) puis PR C (zoom jusqu'aux rues par carte satellite).

# Globe : grain persistant sur iPad (moitié est) — 18 décembre 2026 (America/Toronto)
- Constat du parent (2e photo de l'iPad, après la PR 205) : la moitié du globe à l'est du méridien de Greenwich reste granuleuse et sombre (points noirs sur les zones claires), coupure nette à Greenwich. L'hypothèse précédente (`fwidth`) est donc fausse ou incomplète. Non reproductible sur l'ordinateur de test (Chromium/SwiftShader). Cause réelle INCONNUE.
- Livré (branche globe-fix-grain) : dessin du globe déplacé dans `meridien/shaders.js` en deux variantes (de base sans code de détail; avec détail seulement une fois les tuiles NASA chargées et au zoom ≥ ×3,15); `pow` remplacé par un produit; normalisation protégée; page de test `meridien/diag.html` (5 carrés A à E : zone est de Greenwich en 4096 adouci / sans adoucissement / 2048, zone ouest (témoin), globe normal) qui affiche aussi taille max de texture, précision et puce de l'appareil.
- Preuves : suite complète 0 échec; Chromium : globe, zoom avec détail NASA et page de test sans erreur. NON vérifié sur l'iPad.
- Prochaine action : le parent rouvre le globe (fermer/rouvrir l'onglet); si le grain reste, ouvrir /meridien/diag.html et envoyer UNE photo de l'écran pour désigner le carré fautif (A/B = texture 4096; C = 2048; E = dessin).

# Globe : correction du grain sur iPad et photos en paysage — 18 décembre 2026 (America/Toronto)
- Constat du parent (photo de l'iPad) : moitié droite du globe (à l'est du méridien de Greenwich) granuleuse et sombre, coupure nette au milieu; photo de la tour Eiffel (fond flou) moins belle que le globe.
- Cause probable : l'astuce de dessin des dérivées (`fwidth`, couture de la carte) donne un calcul de netteté faux sur la puce de l'iPad, donc l'image la plus fine est échantillonnée sans lissage (grain). Non reproductible sur l'ordinateur de test (Chromium/SwiftShader).
- Livré (branche globe-fix-ipad) : astuce `fwidth` retirée (reste une couture très fine à l'antiméridien, dans le Pacifique); plus de `return` anticipé dans le dessin; le détail NASA ne s'active qu'à partir de ×3,5 et seulement s'il est plus fin que la carte de base; photos de la tour Eiffel, de la Statue de la Liberté et du Christ remplacées par des photos en paysage (crédits à jour dans photos.js et CREDITS.md).
- Preuves : suite complète 0 échec; Chromium : globe sans défaut, 12 photos chargées, 0 erreur. NON vérifié sur l'iPad : la correction du grain est une hypothèse raisonnée, à confirmer par le parent sur l'appareil.
- Prochaine action : le parent rouvre le globe sur l'iPad (Europe, zoom moyen) et confirme que la moitié droite est nette; sinon envoyer une nouvelle photo.

# Globe : une photo par lieu — 18 décembre 2026 (America/Toronto)
- Demande du parent : montrer des images de l'histoire de façon simple.
- Livré (branche globe-photos) : une photo réelle par lieu (12) en haut de la carte d'histoire; toucher la photo l'agrandit, retoucher (ou Échap) la referme; crédit auteur + licence affiché sous la photo. Photos de Wikimedia Commons (CC BY, CC BY-SA, CC0 ou domaine public), recadrées/réduites à 800×500 (~900 Ko en tout), hébergées avec l'app : aucune requête réseau de plus, `vercel.json` non modifié. Crédits détaillés et liens dans `meridien/photos/CREDITS.md`.
- Preuves : suite complète 0 échec; Chromium headless : les 12 photos se chargent avec le bon crédit, agrandissement et fermeture OK, paysage et portrait, 0 erreur (CSP réelle).
- Limite : une seule photo par lieu (pas une image par chapitre); images actuelles des lieux, pas des documents d'époque. Non testé : iPad/Safari réel.
- Prochaine action : vérifier la version en ligne; si souhaité, ajouter des images d'époque (domaine public) pour « Le chantier » et « D'où ça vient ».

# Globe : détail fin au zoom (tuiles NASA) — 18 décembre 2026 (America/Toronto)
- Demande du parent : « pas assez de zoom » (photo de l'iPad à ×4 : image floue). Réseau déjà permis par le parent.
- Livré (branche globe-detail) : zoom jusqu'à ×20; au-delà de ×2,2 la page charge des tuiles NASA GIBS (Blue Marble relief et fonds marins, niveaux 3 à 7, domaine public) autour de la zone regardée, les assemble en une texture de détail et la fond sur la carte de base; rechargement quand la vue s'arrête ailleurs ou plus près; cache de 300 tuiles; hors réseau, la carte de base reste. `vercel.json` : seul ajout `https://gibs.earthdata.nasa.gov` dans `img-src` (rien d'autre, aucun script ni connexion ajoutés). Requêtes d'images sans identifiant ni référent (Referrer-Policy no-referrer); NASA voit l'adresse IP de l'appareil.
- Preuves : suite complète 0 échec; Chromium headless avec la vraie politique CSP et de vraies tuiles NASA (30 à 54 tuiles, 0 erreur, côte de Rio nette, déplacement et rechargement OK). Non testé : iPad/Safari réel (WebGL, mémoire, fluidité du pincer, consommation de données).
- Limite : résolution native ~500 m par pixel (côtes, relief, grandes villes); pas de rues ni de bâtiments (il faudrait une autre source d'images).
- Prochaine action : essai sur l'iPad; vérifier la version en ligne et l'en-tête CSP.

# Globe : image nette, zoom et centrage — 17 décembre 2026 (America/Toronto)
- Demande du parent : améliorer la vision et le détail du globe en zoom (réseau Google Earth permis).
- Constat : la Terre n'avait que 768×384 px et aucun zoom; le globe ne se tournait pas vers le lieu choisi; les points des lieux étaient mal placés; texte superposé au bouton de retour.
- Livré (branche globe-zoom) : carte du monde 4096×2048 (NASA GIBS « Blue Marble », domaine public, assemblée à partir des tuiles niveau 3 puis hébergée avec l'app, ~1 Mo; crédit affiché dans la page); mipmaps; zoom ×1 à ×4 (pincer, molette, boutons + et −); le lieu choisi se centre et s'agrandit; points de lieux recalculés; glisser dans le sens naturel; éclairage fixe; fond derrière le texte. Aucun réseau à l'exécution, `vercel.json` non modifié. Google Earth n'est pas utilisé : ses images ne sont pas libres d'intégration (clé et conditions Google).
- Preuves : suite complète 0 échec; build copie earth.jpg; Chromium headless : captures (New York, Agra, Paris recentrés, points sur les bons lieux), glisser, molette et boutons modifient la vue, 0 erreur JS. Non testé : iPad/Safari réel (WebGL, pincer, performance).
- Limite : détail continental (relief, côtes, grandes villes non visibles); pour des détails plus fins il faudrait des tuiles réseau (ajout au CSP de vercel.json, décision du parent).
- Prochaine action : essai sur l'iPad (pincer, fluidité); vérifier la version en ligne.

# Le globe (page /meridien/) — 17 décembre 2026 (America/Toronto)
- Demande du parent : ajouter « le globe » (Terre à tourner, 12 lieux, histoires lues à voix haute, voix Enfants/Adultes). Fichiers fournis par le parent dans un dépôt de lecture (luxurahair/globe-educ-ecole, commit 19c2702); rien n'a été écrit dans ce dépôt.
- Livré (branche globe) : dossier `meridien/` (index, app, earth, stories, style, earth.svg) + `src/earth-entry.css`; 4 modifications : lien flottant « Le globe » en bas au centre dans index.html, `meridien` ajouté à la copie de `ops/build.mjs`, `act('meridien')` dans src/app.js, tuile « Le globe » en tête de « play » dans src/child-navigation.js. `vercel.json` non modifié.
- Revue avant fusion : aucun appel réseau, aucune ressource externe; l'image de la Terre est intégrée (data:), compatible avec le CSP existant; la voix utilise la synthèse du navigateur.
- Preuves : suite complète 0 échec; build copie `dist/meridien/`; parcours Chromium headless (lien visible, page du globe avec 12 lieux, bouton « Écouter l'histoire », « ‹ L'atelier » revient à l'app, 0 erreur JS). Non testé : iPad/Safari réel, WebGL et voix sur l'appareil.
- En ligne : PR 200, SHA aa164fe, statut Vercel « educ-ecole » success; /meridien/, /meridien/app.js et /meridien/earth.svg répondent 200; la page d'accueil en ligne contient le lien « Le globe ».
- En attente : essai réel sur l'iPad (rotation au doigt, lecture vocale, retour).
- Prochaine action : le parent essaie le globe sur l'iPad et signale ce qui ne va pas.

# Problème en tableau et fond en tableau — 11 décembre 2026 (America/Toronto)
- Demande du parent : pour une question de logique ou « qu'est-ce qu'il faut calculer », Liana a besoin d'un tableau comme dans ses examens.
- Livré (branche claude/probleme-tableau) : (1) cinquième jeu de « Maths et logique », « Problème en tableau » : tableau Article / Indice / Prix (« x $ de moins que y $ », chaîne d'additions, « N dizaines de plus que l'article 1 », prix écrit, somme, « nombre pair entre »), puis total des articles obligatoires, reste du budget et choix des articles abordables; indice après erreur, case vide non comptée comme erreur, étoile à 7 étapes sur 9 du premier coup; problèmes générés avec une graine (4 thèmes sans nom d'enfant de la famille). (2) Le tableau blanc a une case « Fond en tableau » (colonnes et lignes) en plus du quadrillage.
- Preuves : test de justesse sur 300 problèmes (totaux, reste, articles abordables, indices); parcours Chromium headless du jeu complet (erreur puis correction, étapes 1 à 4, étoile au menu), 0 erreur JS. Pas testé avec un vrai Apple Pencil/Safari.
- En attente : essai réel par Liana; ajuster la difficulté (plus d'étapes, budgets plus grands) selon ses résultats; version 1re année non faite.
- Prochaine action : vérifier la version en ligne.

# Tableau blanc pour les calculs (stylet) — 11 décembre 2026 (America/Toronto)
- Demande du parent : un tableau blanc pour les calculs de Liana avec l'Apple Pencil.
- Livré (branche claude/tableau-maths) : le brouillon existant (traits au stylet, pression, gomme, annuler, quadrillage, « écrire au doigt » désactivé par défaut pour éviter la paume) est maintenant (1) un écran libre « Mon tableau blanc » dans les maths des deux profils, avec rappel des trucs de calcul; (2) à côté du jeu « Maths et logique », nettoyé à chaque question. Brouillons gardés seulement sur l'appareil, par profil. Correction : un mouvement sans événement groupé n'est plus perdu. Le mode simplifié cachait le brouillon; il est réaffiché dans ces deux écrans seulement.
- Preuves : parcours Chromium headless (traits au stylet simulé enregistrés, toucher du doigt ignoré, rechargement conserve le dessin, nettoyage à la question suivante, 0 erreur JS); vérification visuelle en format tablette. Pas testé avec un vrai Apple Pencil/Safari.
- En attente : essai réel avec Apple Pencil sur iPad (lissage, appui de la paume, rejet au doigt); sauvegarde de plusieurs pages si utile.
- Prochaine action : vérifier la version en ligne.

# Maths et logique pour la 3e année — 10 décembre 2026 (America/Toronto)
- Demande du parent : aider Liana sur ses erreurs récentes de maths (feuille de problème et test) et travailler sa logique.
- Livré (branche claude/maths-logique) : tuile « Maths et logique » (3e année seulement) → `src/math-logic.js`, 4 jeux de 6 questions (compenser +1/−1 en addition et même changement en soustraction; mots du calcul « de moins que », « dizaines de plus », « différence », « somme »; « est-ce possible ? » avec budget et estimation; suites et devinettes). Indice court après une erreur, explication après la bonne réponse, étoile à 5 sur 6, 3 étoiles d'historique par jour au maximum (matière Maths). Les questions sont générées avec une graine, sans aucune donnée tirée des feuilles de l'enfant.
- Preuves : `ops/tests/math-logic.test.mjs` vérifie que la bonne réponse de chaque question est mathématiquement correcte (60 graines par jeu); parcours Chromium headless des 4 jeux, 0 erreur JS. Pas testé sur iPad/Safari réel; voix du navigateur simulée.
- En attente : essai par Liana sur appareil réel; ajuster la difficulté selon ses résultats; version pour la 1re année non faite.
- Prochaine action : vérifier la version en ligne.

# Vidéos des sons reliées aux « Histoires de l'école » — 7 décembre 2026 (America/Toronto)
- Demande du parent : placer les vidéos de sons dans l'app pour les deux profils; précision : ce sont les histoires de l'école.
- Livré (branche claude/videos-sons) : 4 vidéos de 30 s (è « bicyclette en chute libre », ch « Dors, bébé », n « gardienne », p « chaloupe »; parties 1 + 2 jointes) dans `icons/sons/`, jouées en haut de la première page de l'histoire importée correspondante (reliée par le titre; le texte du livre reste sur l'appareil). Test `ops/tests/sound-videos.test.mjs`.
- En attente : vidéos des 17 autres sons (prompts prêts, génération Canva à lancer dans l'ordre du plan, ch d'abord); vidéo « e » (sans mémoire; aucune); version approuvée par le parent non confirmée pour è, ch, n, p; essai sur appareil réel.
- Prochaine action : vérifier la version en ligne, puis générer les sons suivants.

# Grenouille complète, ton pré-ado, refrain en vidéo — 6 décembre 2026 (America/Toronto)
- Demande du parent : relire chaque mot, finaliser la version complète de la grenouille, refrain moins bébé et plus adapté aux pré-ados. Vidéo approuvée à l'écran par le parent (« oui parfait »).
- Livré (branche claude/grenouille-preado) : texte de la grenouille réécrit (16 scènes, ton plus pré-ado), nouveau refrain (« Ouille, ouille, ouille… meilleure journée »), vidéo de refrain à la première personne (`icons/films/grenouille-refrain.mp4`, personnage d'environ 11 ans) jouée aux scènes 4, 8, 12 et 16 pour la 3e année; relecture mot par mot des sons des 13 histoires (faux positifs retirés).
- Preuves : suite de tests sans échec (dont fichier vidéo présent et léger); parcours Chromium headless complet (4 refrains avec vidéo, ordre, surlignage, substitution), 0 erreur JS. Voix non vérifiée à l'oreille par moi : la transcription automatique lit mal « ouille » au début du refrain; le parent a validé en écoutant. Non testé sur iPad/Safari réel.
- En attente : refrains vidéo des 12 autres histoires (un à la fois, au ton pré-ado); images 7 à 10 du livre « Emma et la licorne ».
- Prochaine action : fusionner, vérifier le déploiement, puis faire le refrain d'une 2e histoire.

# « Mon film dans ma tête » : une version par profil, version longue et chantée pour la 3e année — 6 décembre 2026 (America/Toronto)
- Demande du parent : garder tel quel ce qui est déjà fait pour la 1re année; refaire pour la 3e année, en allongeant (la mémoire se développe en allongeant, pas en coupant) et en stimulant l'intérêt (elle retient des chansons entières).
- Livré (branche claude/histoires-longues) : 3e année = version « je » longue (≈ 300 mots/histoire, bruitages, humour), refrain chanté après les scènes 4, 8, 12 et 16, mot nouveau, question de substitution (« qui est « elle » ? ») comptée dans le score; 1re année = histoires d'origine (narratrice, dessins animés) et tuile « Mon film dans ma tête » ajoutée à son accueil. Choix par `advanced(profil)` (option `je` de `mountFilm`).
- Preuves : tests unitaires (suite complète sans échec); parcours Chromium headless de la grenouille côté 3e année (mot nouveau, 4 refrains, ordre, 4 surlignages, substitution, fin; 0 erreur JS) et vérification côté 1re année (texte d'origine, pas de mot nouveau). Non testé sur iPad/Safari réel.
- En attente : vidéos « refrain chanté » à la première personne (une par histoire, 13; essai grenouille lancé dans Canva, non intégré); images 7 à 10 du livre « Emma et la licorne »; relecture des textes par le parent.
- Prochaine action : fusionner, vérifier le déploiement, puis refaire les vidéos de refrain une à la fois.

# « Mon film dans ma tête » à la première personne, niveau relevé — 6 décembre 2026 (America/Toronto)
- Demande du parent : augmenter la difficulté et faire parler le personnage (« je ») au lieu d'un narrateur.
- Livré (branche claude/histoires-je) : `src/mental-film-je.js` — pour les 13 histoires, 16 phrases à la première personne sur les mêmes 16 scènes, phrases plus longues et vocabulaire plus riche, 10 mots de pratique plus difficiles (syllabes recomposées par test), un « mot nouveau » expliqué avant l'histoire, question « Dans cette histoire, qui est « je » ? » (substitution du pronom par le nom) puis où / quand / quoi à la première personne. Lecture par la voix de l'app (la voix Canva lit encore l'ancien texte, donc elle n'est pas jouée dans cette version).
- Preuves : `node --test ops/tests/mental-film.test.mjs` 8 réussis (test « je » : 16 scènes identiques, « je » dans ≥ 14 phrases, étiquettes = questions, mots présents dans le texte); parcours complet de la grenouille en Chromium headless (mot nouveau, 16 phrases, ordre, 4 surlignages, fin), 0 erreur JS. Non testé sur iPad/Safari réel.
- En attente : les dessins animés gardent la voix et les sous-titres du narrateur (vidéos Canva à refaire à la première personne, quota Canva en pause); images 7 à 10 du livre « Emma et la licorne » (images 1 à 6 faites, branche claude/livre-emma); intégration des vidéos de sons; essai sur appareil réel.
- Prochaine action : fusionner, vérifier le déploiement (statut Vercel puis fichiers en ligne), puis finir les images du livre.

# Grille « Mon film dans ma tête » alignée — 6 décembre 2026 (America/Toronto)
- Constat (capture d'écran de l'utilisateur, version en ligne ancienne) : cases de hauteurs inégales, bouton « Dessin animé » à des hauteurs différentes, cases sans bouton.
- Livré : CSS `.mf-grid/.mf-cell` (cases de même hauteur, bouton aligné en bas). Preuve : mesure Chromium headless (boutons alignés par rangée), `node ops/test.mjs` fail 0.
- En attente : déploiement Vercel (limite « retry in 24 hours »); la version en ligne n'a pas encore les 13 dessins animés, donc les 6 dernières histoires n'y ont pas de bouton. Non testé sur iPad/Safari réel.
- Prochaine action : vérifier le déploiement dès que la limite est levée.

# Toutes les histoires à 16 phrases / 4 vidéos (~1 minute) — 5 décembre 2026, 21 h 35 UTC (America/Toronto)


Branche claude/histoires-huit. Suite de la demande « 1 minute par histoire avec les sons à travailler ».
Livré : pique-nique, anniversaire, jardin, bibliothèque, bateau et orage passent à 16 phrases / 4 vidéos Canva (bibliothèque : partie 2 refaite pour suivre l'histoire; bateau : partie 1 refaite, le dernier plan était muet). 10 mots de pratique par histoire (sons complexes, doubles consonnes, syllabes inversées). Images par phrase, sous-titres alignés sur la voix. Le test d'unité accepte maintenant qu'aucune histoire ne soit sans film.
Preuves : tests d'unité (7 réussis, suite complète sans échec); essai Chromium de l'orage, 16 sous-titres synchronisés, 0 erreur JS (les 5 autres histoires de la série ont le même format, vérifiées par test d'unité seulement). Déploiement à vérifier après fusion.
Blocage exact : Vercel « Deployment rate limited — retry in 24 hours » (limite de builds du plan) depuis la fusion de la PR #189; la PR #189 et celle-ci ne sont pas en ligne tant que la limite n'est pas levée.
Observations : voix Canva non vérifiée à l'oreille (accent québécois non confirmé); « fait un vœu » transcrit « fête un vœu » par la reconnaissance vocale, texte conservé; essai Safari/iPad jamais fait sur appareil réel.
En attente : livre « Emma et la licorne »; nouvelles histoires bâties autour des sons ciblés; essai sur l'appareil réel; décision du parent sur le plan Vercel.
Prochaine action : fusionner la PR, vérifier le déploiement (statut Vercel puis fichiers en ligne) une fois la limite levée.

# Blocage déploiement Vercel et avancement des histoires — 5 décembre 2026 (America/Toronto)

BLOCAGE EXACT : Vercel refuse les déploiements du projet educ-ecole (« Deployment rate limited — retry in 24 hours », limite de builds du plan). La PR #189 (pique-nique, anniversaire, jardin, bibliothèque partie 1) est fusionnée sur main mais NON déployée : le site en ligne montre l'état de la PR #188 (patinoire, cabane, chat, grenouille, perroquet, cacatoès, licorne à ~1 minute). Les images de référence Canva sont téléversées depuis raw.githubusercontent.com (dépôt public), ce qui ne dépend pas de Vercel.
En cours sur la branche claude/histoires-huit : parties 2 du pique-nique, de l'anniversaire et du jardin intégrées (8 phrases); partie 2 de la bibliothèque écartée (l'histoire repartait en arrière après « Lila emprunte trois livres »), à regénérer.
Prochaine action : générer les parties 3-4 (pique-nique, anniversaire, jardin), refaire la bibliothèque, bateau, orage; regrouper en une seule PR pour limiter les déploiements; décider avec le parent s'il faut passer à un plan Vercel supérieur ou attendre 24 h.

# Pique-nique, anniversaire, jardin et bibliothèque : dessin animé partie 1 — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-sept. Début de la dernière série (histoires encore sans film) : première vidéo Canva de 15 s (4 phrases) pour 4 des 6 histoires restantes, images par phrase et mots de pratique pour les mots déjà présents. Phrases raccourcies pour la voix; le jardin dit « En mai… chez Mamie ».
Preuves : test d'unité (7 réussis); essai Chromium des 4 histoires, sous-titres synchronisés, 0 erreur JS. Déploiement à vérifier après fusion.
Observation : la reconnaissance vocale a transcrit « fait un vœu » (anniversaire) en « fête un vœu »; texte conservé tel qu'écrit, non vérifié à l'oreille.
En attente : parties 2 à 4 de ces 4 histoires (16 phrases chacune, à écrire avec les sons visés), bateau et orage en entier; livre « Emma et la licorne »; essai sur l'appareil réel.
Prochaine action : après fusion et déploiement, téléverser les images comme références Canva et lancer les parties 2.

# Cacatoès blanc et licorne magique : 16 phrases, 4 vidéos chacun (~1 minute) — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-six. Suite de la demande « 1 minute par histoire avec les sons à travailler ».
Livré : cacatoès et licorne passent à 16 phrases / 4 vidéos Canva, images par phrase, mots de pratique ciblés (grai|ne, a|beille, bour|don|ne, ruis|seau, gre|nouille, trem|pe, bril|lan|te, cof|fre, etc.). Personnages gardés par images de référence tirées des parties 1-2.
Preuves : test d'unité (7 réussis); essai Chromium des 2 histoires, sous-titres synchronisés, 0 erreur JS. Déploiement à vérifier après fusion.
Les 4 histoires d'animaux (grenouille, perroquet, cacatoès, licorne) ont maintenant ~1 minute; patinoire, cabane et chat aussi.
En attente : 4 parties pour pique-nique, anniversaire, jardin, bibliothèque, bateau, orage; livre « Emma et la licorne »; essai sur l'appareil réel; voix Canva non vérifiée à l'oreille.
Prochaine action : les 6 autres histoires par rafales de 3-4 vidéos.

# Grenouille de Léa et perroquet farceur : 16 phrases, 4 vidéos chacun (~1 minute) — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-cinq. Suite de la demande « 1 minute par histoire avec les sons à travailler ».
Livré : grenouille et perroquet passent à 16 phrases / 4 vidéos Canva, images par phrase, mots de pratique ciblés (cail|lou, pa|ra|pluie, li|bel|lule, bou|teil|le, é|pon|ge, clown, etc.). Personnages gardés par images de référence tirées des parties 1-2.
Preuves : test d'unité (7 réussis); essai Chromium des 2 histoires, 16 sous-titres synchronisés, 0 erreur JS. Déploiement à vérifier après fusion.
Observations : la voix Canva du perroquet (partie 4) a dit « Clown ! » trois fois à la place de « Le perroquet répète : clown, clown ! » — la phrase affichée a été alignée sur ce qui est entendu; la première phrase de cette partie est mal transcrite par la reconnaissance vocale (texte conservé tel qu'écrit, non vérifié à l'oreille).
En attente : parties 3 et 4 de cacatoès et licorne; 4 parties pour pique-nique, anniversaire, jardin, bibliothèque, bateau, orage; livre « Emma et la licorne »; essai sur l'appareil réel.
Prochaine action : cacatoès et licorne, puis les 6 autres histoires par rafales de 3-4 vidéos.

# Patinoire, cabane à sucre et chat de Zoé : 16 phrases, 4 vidéos chacune (~1 minute) — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-quatre. Demande du parent : chaque histoire dure environ 1 minute avec les sons à travailler.
Livré : patinoire, cabane à sucre et chat de Zoé ont maintenant 16 phrases / 4 vidéos Canva (~1 min), images par phrase, mots de pratique ciblés (frei|ner, re|cu|lant, ba|ril, ron|ron|ne, etc.).
Preuves : tests d'unité et npm test réussis; essai Chromium des 3 histoires, parties enchaînées, texte synchronisé, 0 erreur JS. Déploiement à vérifier après fusion.
En attente : parties 3 et 4 de grenouille, perroquet, cacatoès, licorne; 4 parties pour pique-nique, anniversaire, jardin, bibliothèque, bateau, orage (quota Canva par rafales de 3-4 vidéos); essai sur l'appareil réel; voix Canva non vérifiée à l'oreille.
Prochaine action : lancer les parties restantes par petites rafales, puis le livre « Emma et la licorne ».

# Patinoire (12 phrases), cabane à sucre et chat de Zoé (8 phrases) — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-suite2. Demande du parent : chaque histoire doit durer environ 1 minute (4 vidéos de 15 s) avec les sons à travailler.
Livré : patinoire 12 phrases / 3 vidéos (~45 s); cabane à sucre et chat de Zoé 8 phrases / 2 vidéos (~30 s); images par phrase, mots de pratique ciblés (frei|ner, re|cu|lant, glis|se, fou|lard, crê|pes, chau|dron, ré|veille, etc.). Limite des tests relevée à 16 phrases.
Preuves : test d'unité (7 réussis); essai Chromium des 3 histoires, parties enchaînées, texte synchronisé, 0 erreur JS.
BLOCAGE EXACT : Canva a refusé la génération suivante (quota_exceeded : « usage IA temporairement en pause »). Reste à produire pour atteindre 1 minute : partie 4 de la patinoire, parties 3 et 4 de cabane/chat/grenouille/perroquet/cacatoès/licorne, 4 parties pour pique-nique, anniversaire, jardin, bibliothèque, bateau, orage (environ 38 vidéos). Textes de parties 3-4 de cabane et chat déjà rédigés dans la conversation, non publiés.
En attente : reprise du quota Canva (ou autre plan); essai sur l'appareil réel; voix Canva non vérifiée à l'oreille (« sirop » transcrit « cireau », probablement la prononciation québécoise).
Prochaine action : relancer les vidéos quand le quota revient; sinon décider avec le parent (30 s au lieu de 60 s, ou autre moyen).

# Patinoire, cabane à sucre et chat de Zoé : dessin animé partie 1 — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-neuf. Suite de « finalise les autres » : 3 des 9 histoires ont maintenant une première vidéo Canva (15 s, 4 phrases) avec images par phrase et mots de pratique ciblés; la partie 2 (4 phrases de plus, mêmes personnages via images de référence) est lancée après publication des images.
Phrases ajustées pour la voix : patinoire (« Un chien entre sur la glace… »), cabane (« …emmène les enfants à la cabane »), chat (« …dans la chambre » au lieu de « salon », mot mal prononcé par la voix Canva).
Preuves : test d'unité (7 réussis); essai Chromium des 3 dessins animés, 0 erreur JS. Observation : dans la vidéo du chat, la voix ajoute « Chut ! » (non écrit) et décale la phrase 4 à 12,3 s; les repères en tiennent compte.
En attente : parties 2 de ces 3 histoires; les 6 autres (pique-nique, anniversaire, jardin, bibliothèque, bateau, orage); essai sur l'appareil réel; accent de la voix Canva non vérifié à l'oreille.
Prochaine action : parties 2 puis 6 autres histoires, puis le livre.

# Grenouille, perroquet et cacatoès en 8 phrases et 2 vidéos — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-suite. Suite de la demande « histoires environ deux fois plus longues ».
Livré : parties 2 (4 phrases, ~15 s chacune) pour la grenouille, le perroquet et le cacatoès, générées avec les images de la partie 1 comme références Canva (mêmes personnages et décors); chaque histoire a maintenant 8 phrases, 2 vidéos, 8 images et 10 mots de pratique ciblés (ouille/euille/eille, ien, ain, doubles consonnes, syllabes inversées); focusOf reconnaît aussi ouil, euille.
Preuves : test d'unité (7 réussis); transcription locale des 3 parties 2 = 4 phrases chacune, repères de coupe ajustés; essai Chromium (Liana, bouton Dessin animé du menu) : 8 phrases synchronisées sur 2 vidéos par histoire, 0 erreur JS. Le cacatoès a été relancé une fois (phrase 4 trop dense pour sa durée).
En attente : essai sur l'appareil réel; la voix de Canva n'a pu être jugée que par transcription automatique (accent et prononciation non vérifiés à l'oreille; la transcription lit « cacatoès » en « cacato est »); quota Canva à surveiller; état en ligne à vérifier après la fusion.
Prochaine action : les 9 histoires sans dessin animé, puis le livre « Emma et la licorne ».

# Histoires plus longues : support de 2 vidéos et licorne en 8 phrases — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-longues. Demande du parent : finaliser les autres histoires et les rendre environ deux fois plus longues.
Livré : (a) le moteur gère maintenant un dessin animé en plusieurs parties (film.parts) : voix de Canva à l'écoute, images du jeu d'ordre et lecteur vidéo qui enchaîne les parties; (b) « La licorne magique » passe à 8 phrases en 2 vidéos (la partie 2 garde les mêmes personnages et la même clairière en réutilisant des images de la partie 1 comme références Canva); mots de pratique : 10, avec les sons ciblés soulignés.
Preuves : test d'unité (7 réussis); transcription locale de la partie 2 = 4 phrases exactes (0, 3,3, 6,2, 9,4 s); essai Chromium : 8 phrases jouées par le son de Canva, 8 images, 2 vidéos enchaînées, texte synchronisé, 0 parole de l'app pendant la vidéo, 0 erreur JS.
En attente : essai sur l'appareil réel; chaque vidéo consomme le quota IA Canva du parent; il reste à allonger la grenouille, le perroquet et le cacatoès (partie 2 chacun) et à animer les 9 autres histoires; un livre de 10 pages (Emma et la licorne) a été choisi par le parent, à construire ensuite.
Prochaine action : parties 2 des 3 autres histoires animées, puis les 9 autres, puis le livre.

# Mots de pratique ciblés sur les sons à décoder (4 histoires animées) — 5 décembre 2026 (America/Toronto)

Branche claude/mots-sons-cibles. Demande du parent : adapter les difficultés de décodage de la communication d'orthopédagogie (reçue en séance, non copiée dans le dépôt) : sons complexes, doubles consonnes, syllabes inversées.
Livré : 8 mots de pratique rechoisis pour la grenouille, le perroquet, le cacatoès et la licorne (au moins 6 sur 8 portent un son ciblé); le son à regarder est souligné en jaune dans le mot découpé en syllabes (sons complexes : ouille, aille, eille, ien, ion, ain, ein; doubles consonnes : br, cr, dr, fl, fr, gr, pl, pr, tr, bl, cl, gl, vr; syllabes inversées : ex. ver, bor, sur). Phrase d'aide ajoutée sous « Les mots de l'histoire ».
Preuves : test d'unité (7 réussis, dont focusOf et au moins 6 mots sur 8 par histoire); essai Chromium (licorne) : mots soulignés, 0 erreur JS; capture vérifiée.
En attente : essai sur l'appareil réel. Les textes des histoires n'ont pas changé : seules les phrases qui contiennent déjà ces sons sont couvertes. Suite : nouvelles histoires bâties autour d'un son (ouille/aille/eille, ien/ion, ain/ein, doubles consonnes avec inversions, syllabes inversées), une vidéo Canva chacune; les 9 anciennes histoires sans dessin animé gardent leurs mots actuels.
Rappel : aucun nom d'enfant ni contenu du rapport ne doit être écrit dans le dépôt public.

# Perroquet : « salon » remplacé par « cuisine » (voix de Canva) — 5 décembre 2026 (America/Toronto)

Branche claude/perroquet-cuisine. Retour du parent : la voix disait « sason » au lieu de « salon » dans la vidéo du perroquet (la transcription locale l'avait déjà relevé, « saçon »; je l'avais attribué à la transcription à tort).
Livré : nouvelle vidéo Canva (1,2 Mo, volume normalisé) où la cage est dans la cuisine; texte, étiquette OÙ, question et mot à pratiquer (cui·si·ne) mis à jour; 4 nouvelles images; moments des phrases remesurés (0, 3,9, 6,4, 9,4 s).
Preuves : transcription locale de la nouvelle vidéo = 4 phrases exactes, « cuisine » bien reconnu; test d'unité (6 réussis); essai Chromium : 4 phrases jouées par la voix de Canva, 4 images chargées, 0 parole de l'app pendant la vidéo, 0 erreur JS.
En attente : écoute du parent (la transcription ne juge pas l'accent); essai sur l'appareil réel; une vidéo de plus consommée sur le quota IA Canva.

# Écoute des histoires : pause plus longue entre les phrases — 5 décembre 2026 (America/Toronto)

Branche claude/film-pause-ecoute. Demande du parent (photo de l'écran « Écoute bien ») : plus d'espace entre les lectures des phrases 1 à 4.
Livré : la pause « Ferme les yeux et imagine la scène » passe de 4,5 s à 9 s entre chaque phrase; le bouton « Suivant » permet toujours de passer avant la fin.
Preuves : test d'unité sans échec.
En attente : essai sur l'appareil réel; si 9 s est trop long ou trop court, dire la durée voulue. Interprétation à confirmer : « espace » = pause de temps (pas un changement de mise en page).

# Bouton « Dessin animé » directement dans le menu des histoires — 5 décembre 2026 (America/Toronto)

Branche claude/film-bouton-dessin-anime. Retour du parent : les vidéos ne se voient pas dans l'application.
Constat : le dessin animé n'était offert qu'à la toute fin de l'histoire (après l'écoute, le jeu d'ordre et les questions), et la tuile « Mon film dans ma tête » n'existe que sur l'accueil du profil de 3e année (Liana), pas sur celui de 1re année.
Livré : un bouton « 🎞️ Dessin animé » sous chaque carte d'histoire qui en a un (4 histoires).
Preuves : essai Chromium (profil de 3e année) : 4 boutons dans le menu, la vidéo s'ouvre et avance, 0 erreur JS; test d'unité sans échec.
En attente : décision du parent sur la tuile pour le profil de 1re année; essai sur l'appareil réel; le déploiement précédent (licorne) était encore en attente chez Vercel au moment de la rédaction.

# Histoire de la licorne magique — 5 décembre 2026 (America/Toronto)

Branche claude/histoire-licorne. Demande du parent : « Licorne magique ».
Livré : histoire « La licorne magique » (4 phrases QUI/OÙ/QUAND/QUOI, 8 mots à syllabes) avec dessin animé Canva voix incluse (1,1 Mo, volume normalisé) et 4 images tirées de la vidéo. Total : 13 histoires, 4 avec dessin animé.
Preuves : transcription locale de la vidéo = les 4 phrases exactes, moments mesurés (0, 3,7, 6,5, 9,7 s); test d'unité (6 réussis); essai Chromium : 4 phrases jouées par le son de Canva, 4 images chargées, texte synchronisé, 0 parole de l'app pendant la vidéo, quiz de pratique ouvert, 0 erreur JS.
En attente : accent de la voix de Canva non vérifié; essai sur l'appareil réel (iPad/Safari non testé); consomme le quota IA Canva du parent; les 7 anciennes histoires gardent emojis et voix de l'appareil.
Prochaine action : demander au parent quelles histoires animer ensuite.

# Histoires d'animaux : le perroquet et le cacatoès — 5 décembre 2026 (America/Toronto)

Branche claude/histoires-animaux. Demande du parent : ajouter des histoires d'animaux (perroquet, cacatoès) avec dessin animé.
Livré : 2 histoires (« Le perroquet farceur », « Le cacatoès blanc ») avec chacune une vidéo Canva voix incluse (environ 1,2 Mo, volume normalisé), 4 images tirées de la vidéo, 4 phrases à étiquettes QUI/OÙ/QUAND/QUOI, 8 mots à syllabes pour la pratique. Total : 12 histoires, 3 avec dessin animé.
Preuves : test d'unité (6 réussis); essai Chromium pour chaque histoire : 4 phrases jouées par le son de Canva à l'écoute, 4 images chargées, texte synchronisé avec la voix, 0 parole de l'app pendant la vidéo, mots de fin et quiz de pratique ouverts, 0 erreur JS.
En attente : accent de la voix de Canva non vérifié (la transcription locale fait des fautes comme « saçon », ce qui ne prouve pas une mauvaise prononciation); essai sur l'appareil réel (iPad/Safari non testé); les 7 anciennes histoires gardent emojis et voix de l'appareil. Chaque nouvelle vidéo consomme le quota IA Canva du parent.
Prochaine action : demander au parent quelles histoires animer ensuite.

# Histoire de la grenouille : vraies images et voix de Canva à l'écoute — 5 décembre 2026 (America/Toronto)

Branche claude/film-images-voix. Retour du parent : les images (emojis) du jeu d'ordre ne sont pas représentatives ni belles; le narrateur de l'étape « Écoute bien » n'est pas bon.
Livré : (a) jeu « remets ton film en ordre » de la grenouille avec 4 vraies images du dessin animé (icons/films/grenouille-1..4.jpg, environ 30 Ko chacune) au lieu des emojis; les autres histoires gardent les emojis tant qu'elles n'ont pas leurs images; (b) étape « Écoute bien » de la grenouille : la voix de Canva (extraite du fichier du dessin animé, phrase par phrase, sans montrer les images) remplace la voix de l'appareil; repli automatique sur la voix de l'app si le son est bloqué.
Preuves : test d'unité (images, fins de phrases); essai Chromium : 4 phrases jouées par le son de Canva, 0 phrase lue par la voix de l'app pendant l'écoute, 4 images chargées, 0 erreur JS.
En attente : essai sur l'appareil réel. « On n'est pas à jour » (message du parent) : non vérifié — si l'écran ne montre pas les images, c'est probablement une copie en cache de l'app; recharger la page. Les autres étapes (questions, bravo) gardent la voix de l'appareil.

# Dessin animé : son de la vidéo remonté — 5 décembre 2026 (America/Toronto)

Branche claude/dessin-anime-son. Constat du parent : la voix ne s'entend pas dans les vidéos.
Constat technique : le fichier contenait bien la voix (transcription exacte) mais à un niveau très bas (−28 dB en moyenne, crête −10,5 dB).
Livré : normalisation du volume de icons/films/grenouille.mp4 (−18 dB en moyenne, crête −1,5 dB, sans saturation); mêmes images, mêmes moments (transcription : phrases à 0, 3,4, 6,3 et 9,5 s); 1,2 Mo.
Preuves : mesure du volume avant/après; transcription locale de la version corrigée (4 phrases exactes); test d'unité (taille et scènes) sans échec.
En attente : écoute par le parent sur l'appareil réel (si toujours muet : vérifier le bouton sourdine/volume de l'appareil, le mode silencieux de l'iPad, et dire l'appareil utilisé).

# Dessin animé : on garde la voix de Canva dans la vidéo — 5 décembre 2026 (America/Toronto)

Branche claude/dessin-anime-voix-canva. Décision du parent : garder la voix de Canva dans la vidéo (le son est garanti, indépendant de l'appareil).
Livré : icons/films/grenouille.mp4 remplacée par la version avec voix et musique (1,1 Mo); la narratrice de l'app ne lit plus pendant la vidéo; le texte de la bulle suit la voix (changements à 3,3 s, 6,2 s, 9,4 s, mesurés par transcription locale de la voix); boutons musique/écouter retirés; l'écran de fin (mots, syllabes, pratique) est inchangé et garde la voix de l'app pour les mots.
Preuves : transcription de la voix (mots exacts des 4 phrases, bonnes scènes); essai Chromium (vidéo VP9 de remplacement) : son actif, texte aux bons moments, l'app ne parle pas pendant la vidéo, 0 erreur JS; test d'unité mis à jour.
Limites : la voix de Canva est une voix générée dont l'accent québécois n'est pas garanti et qu'on ne peut pas ajuster; la voix des autres écrans reste celle de l'app; iPad/Safari non testés (son de la vidéo après un toucher).
En attente : écoute par le parent (accent, ton); essai sur iPad.

# Dessin animé : la voix de l'app passe en priorité — 5 décembre 2026 (America/Toronto)

Branche claude/dessin-anime-voix. Demande du parent : la voix orale doit s'entendre, pas seulement le texte.
Livré : musique de la vidéo coupée par défaut (Safari/iPad ne permet pas de baisser le volume d'une vidéo : la musique pouvait couvrir ou perturber la voix de synthèse); bouton « 🎵 Musique : non/oui »; bouton « 🔊 Écouter » dans la bulle pour réentendre la phrase d'un toucher (le toucher garantit l'autorisation de son du navigateur).
Preuves : essai Chromium (muet par défaut, 🔊 relit la phrase affichée, bouton musique bascule, 0 erreur JS); la voix réelle n'est pas entendue ici (voix simulée).
En attente : essai sur iPad/Safari et sur le Mac pour confirmer que la voix s'entend pendant la vidéo; si ce n'est pas le cas, noter l'appareil et le message d'aide de voix affiché.

# Dessin animé de la grenouille, avec la voix de l'app — 5 décembre 2026 (America/Toronto)

Branche claude/dessin-anime-grenouille. Demande du parent : un dessin animé (style bande dessinée) de l'histoire, voix québécoise de l'app sans décalage, texte en bulle sous l'animation, puis pratique des mots difficiles (syllabes, quiz).
Livré : (a) vidéo de 15 s générée dans Canva (style Cartoon, musique seulement, sans voix), allégée à 1,2 Mo : icons/films/grenouille.mp4 (personnages fictifs, aucune donnée d'enfant); (b) lecteur dans « Mon film dans ma tête » : bouton « Regarde le dessin animé » à la fin de l'histoire de la grenouille; la narratrice de l'app lit chaque phrase au début de sa scène, texte affiché dans une bulle sous la vidéo; si la voix n'a pas fini quand la scène change, la vidéo attend la fin de la phrase (jamais de voix coupée ni superposée); (c) écran de fin : 8 mots de l'histoire avec syllabes en deux couleurs (découpage vérifié à la main : gre·nouille), mot à entendre en touchant; bouton « Pratique ces mots » qui ouvre le mur puis le quiz avec ces mots (même registre de reprise des mots ratés).
Preuves : test d'unité (scènes, vidéo présente et légère, syllabes); essai Chromium (vidéo VP9 de remplacement car ce Chromium n'a pas H.264) : voix instantanée = phrases à 0, 3,6, 6,7 et 9,7 s; voix lente (4,5 s) = pauses de 1 à 1,5 s sans voix coupée; 0 erreur JS. La première version avec voix Canva a été vérifiée par transcription (mots exacts, bonnes scènes) mais n'est pas utilisée dans l'app.
En attente : essai sur iPad/Safari (lecture vidéo, son après un toucher, pauses); un cadrage de la vidéo coupe la tête de Léa vers 7 s; dire si la voix de l'app suit bien l'image.

# Mon film dans ma tête : comprendre en imaginant — 5 décembre 2026 (America/Toronto)

Branche claude/film-dans-ma-tete. Demande du parent : ajouter la stratégie « je me fais mon film dans ma tête » (compréhension de lecture).
Livré : src/mental-film.js, tuile « 🎬 Mon film dans ma tête » dans le monde de Liana (et dans la roue). 10 petites histoires de 4 phrases, lues par la voix de la narratrice (le décodage ne bloque pas la compréhension). Parcours : (1) écouter phrase par phrase avec une pause « ferme les yeux et imagine » (bouton Suivant); (2) remettre le film en ordre avec des images; (3) surligner dans le texte QUI, OÙ, QUAND, QUOI (indice après une erreur); (4) invitation à raconter le film à un adulte. Réussite = 80 % du premier coup; +5 étoiles, 3 par jour au maximum; aucune note affichée, aucun diagnostic.
Preuves : 4 tests (validité des 10 histoires, parseSentence, ordre jamais identique, réussite); essai Chromium complet (avec erreurs : pas d'étoile; sans erreur : 1 étoile, carte cochée; 0 erreur JS). Non testé : lecture avec la vraie voix en ligne, iPad/Safari.
En attente : essai avec Liana; dire si les histoires sont trop faciles ou trop courtes.

# Syllabes : au début, au milieu et à la fin des mots — 5 décembre 2026 (America/Toronto)

Branche claude/syllabes-positions. Demande du parent : trouver des exemples où la syllabe est placée à différents endroits du mot (pas toujours au début) pour apprendre à la décoder.
Livré : (a) banque passée de 328 à 607 mots : pour 57 des 58 syllabes il y a des mots où la syllabe est au milieu et/ou à la fin (ex. fla : inflation, enflammer; cra : écraser, écran, démocratie; bra : cobra, vibrant; tra : contrat, étrange; ar : jardin, radar, cauchemar; ien : bientôt, combien, italien; ion : stationner, région, télévision; ouille : chatouiller, patrouille; eille : réveiller, oreiller). Seule « flo » reste au début (aucun mot courant). Position calculée par le code (positionOf : début / milieu / fin). (b) Leçon : la découverte montre la syllabe « Au début du mot », « Au milieu du mot », « À la fin du mot » (2 mots par endroit, dits un à un, syllabe surlignée); les 6 mots à entendre sont pris à tour de rôle à chaque endroit (jamais seulement des mots qui commencent par la syllabe); les mots à former préfèrent ceux où la syllabe n'est pas au début. (c) Correction : mes classes d'affichage (sl-*) entraient en conflit avec un ancien écran (simple-navigation.css) et faisaient chevaucher les mots; renommées ly-*.
Preuves : tests (mots contenant la syllabe, positions, 57/58 syllabes à 2 endroits ou plus, découverte et mots entendus variés pour ar, cra, tra, ion, ouille, ol); suite 742 réussie; essais Chromium (ar, cra) : découverte début/milieu/fin, mots entendus variés, mots formés non-début (jar·din, re·cra·cher), étoile, 0 erreur JS; capture de la découverte regardée. NON vérifié : voix qui lit les mots, iPad réel.
En attente : essai avec Liana; dire quels mots sont trop faciles ou trop durs.

# Atelier de lecture : une syllabe à la fois, dans plusieurs vrais mots — 5 décembre 2026 (America/Toronto)

Branche claude/syllabes-en-mots. Demande du parent : avec les syllabes, l'enfant doit former des mots et comprendre, pas seulement lire la syllabe : plusieurs mots par syllabe comme test; on présente la syllabe, on dit un mot, une liste, elle trouve le bon.
Livré : (a) src/syllable-words.js : banque de 328 VRAIS mots pour 58 syllabes (35 groupes de consonnes dont dro, pri, fli; 15 syllabes inverses; 8 sons complexes : ouille, eille, aille, ien, ain, ein, ion, oin); chaque mot contient la syllabe (vérifié par test). (b) Atelier de lecture (Liana) : choisir un atelier, puis une syllabe (✓ quand elle est connue), puis une leçon : 1) Découverte : la syllabe est montrée et dite, puis 4 mots avec la syllabe surlignée, dits un à un (bouton Passer). 2) « J'entends un mot » : 6 mots dits; DESSOUS une liste de 4 VRAIS mots (surtout de la même syllabe) : elle touche le bon. 3) « Je forme le mot » : 2 mots à reconstruire en touchant les syllabes dans l'ordre (la syllabe travaillée reste toujours entière : stat + ion, ch + ien). 4) « Je comprends » : une image, 4 mots : quel mot va avec l'image (images : emoji pour les mots concrets). Ratés redemandés à la fin, retenus (2 bonnes réponses de suite). Syllabe « connue » à 80 % du premier coup; +5 étoiles (3 par jour). La « Série rapide » avec suggestions qui se ressemblent reste disponible. Aucun chrono.
Preuves : 7 tests de banque, choix, plan de leçon, formation de mots, images; suite 740 réussie; essais Chromium de 4 leçons (fla, ion, ien, ol) : découverte, 6 mots dits avec liste, 1 faux redemandé, 2 mots formés, images, syllabe validée, étoile, 0 erreur JS; captures regardées. NON vérifié : voix qui lit « fla », « dro » (voix simulée), iPad réel.
Limites : outil d'entraînement, pas un diagnostic. Les mots sont choisis pour un enfant de 8 ans; certaines syllabes ont peu de mots (fli : 2 mots).
En attente : essai avec Liana (la voix lit-elle bien les syllabes isolées ? les mots sont-ils de la bonne difficulté ?). Pas encore fait : « je me fais mon film dans ma tête » (compréhension), assemblage de syllabes à partir des sons enregistrés.

# Atelier de lecture avec suggestions « dont le vrai » — 5 décembre 2026 (America/Toronto)

Branche claude/atelier-lecture. Demande du parent, après la lecture du bulletin d'orthopédagogie de Liana (aucune donnée du bulletin n'est dans le dépôt) : travailler avec des suggestions de mots sous la consigne, dont le vrai. Points visés par le bulletin : syllabes à doubles consonnes (dro, pri, fli), syllabes inverses (bol, mal, sur, pir), sons complexes (ouille, eille, ien, ein, ain, ion), inversions de sons (FAL/FLA, CAR/CRA).
Livré : (a) src/lookalikes.js : suggestions qui ressemblent au vrai mot (sons inversés fla→fal/alf, consonne voisine fla→fra, sons complexes ien→ein, lettres doubles) et qui se prononcent (filtre : jamais « lfa », « hcien »); le vrai mot y est toujours. (b) src/reading-workshop.js + tuile « 🔡 Atelier de lecture » (Liana seulement) : trois ateliers (groupes de consonnes 55 items, syllabes inverses 36, sons complexes 33). Série de 8 : on entend le mot, DESSOUS 4 suggestions (le vrai + 3 qui lui ressemblent), l'enfant touche le bon; faux : le bon est montré et redit; les ratés repassent à la fin de la série, sont retenus (2 bonnes réponses de suite pour sortir de la liste) et reviennent dans « Reprendre mes ratés ». +5 étoiles si 7 sur 8 du premier coup (3 par jour, id atelier:jour:n). Sans chrono. (c) Quiz des mots : bouton « 💡 Suggestions » sous la ligne d'écriture (4 choix dont le vrai); une bonne réponse avec aide est notée à part (helped) et ne compte ni comme réussie ni pour les étoiles; le mot reste à travailler. L'enfant peut toujours écrire elle-même.
Preuves : tests (suggestions pour les 126 items et les 152 mots de Nadon : le vrai y est, sans doublon, prononçables; séries; mots aidés); suite 734 réussie; essai Chromium : atelier de Liana (8 + 2 reprises, vrai toujours présent, ratés retenus, 0 erreur JS), Mely-Ann ne voit pas l'atelier, suggestions du quiz et enregistrement « aidé » vérifiés; captures regardées. NON vérifié : prononciation des syllabes isolées par la voix (voix simulée dans l'essai; la voix de l'appareil peut mal lire « dro », « fli »), iPad réel.
Limites : outil d'entraînement, jamais un diagnostic ni une évaluation. Le bulletin dit que le décodage reste à retravailler; une évaluation par un professionnel (orthophoniste, vue) reste à demander à l'école.
En attente : le parent essaie l'atelier avec Liana et dit si la voix lit bien les syllabes; autres idées du bulletin non faites : « je me fais mon film dans la tête » (compréhension), mode de lecture confortable.

# Images des mots, mur des mots et quiz de dictée — 2 décembre 2026 (America/Toronto)

Branche claude/quiz-mots-frequents. Demande du parent : une image adaptée aux mots (si possible); une page où l'enfant voit tous les mots fréquents; un quiz où l'app dit le mot, l'enfant l'écrit sans faute, puis on lui montre le mot et on retient les mots ratés pour qu'elle se reprenne.
Livré : (a) src/word-pictures.js : image (emoji) pour les mots concrets SEULEMENT (animaux, famille, couleurs, nombres, objets, jours…) : 77 des 152 mots de Nadon, 43 des 69 mots de Liana; aucune image pour les petits mots (de, pour, avec…), rien d'inventé; l'image est un indice, l'enfant écrit toujours le mot. Affichée dans le jeu des 5 mots, le mur et le quiz. (b) src/frequent-quiz.js + tuile « 📋 Quiz des mots » (hub des deux filles, donc dans la roue) : « Mur des mots » avec tous les mots (toucher = écouter; pastille ✓ réussi, 🔁 à reprendre; filtres Tous / À reprendre / Réussis; barre « X / N mots réussis »). Quiz de 10 mots : l'app dit le mot, l'enfant l'écrit (bouton « Écouter encore »). Erreur : le mot est montré avec les lettres à revoir en rouge, redit, puis recopié (3 essais). À la fin du quiz, « Je me reprends » : les mots ratés sont redemandés tout de suite. Un mot raté est retenu et ne quitte « À reprendre » qu'après 2 bonnes réponses de suite (la reprise immédiate compte pour la 1re); « Reprendre mes mots ratés » lance un quiz de ces mots seulement; le quiz normal en remet jusqu'à la moitié. +5 étoiles si 8 mots sur 10 sans faute du premier coup (3 quiz par jour au plus, id freqq:jour:n). Données dans le profil de chaque fille (freqQuiz), séparées.
Preuves : 5 tests unitaires (mots retenus, mur, choix des mots du quiz, variété, images); suite 729 réussie; essai Chromium complet pour Mely-Ann : 152 mots au mur dont 77 avec image, quiz de 10 mots (7 bons, 3 volontairement faux : mot montré, recopié, redemandé), 3 mots restent « à reprendre », 7 « réussis », 0 erreur JS; captures regardées. NON vérifié : tablette/iPad réels, voix en ligne de conteuse sur ce quiz (le test utilise une voix simulée).
En attente : le parent essaie (le quiz de 10 mots est-il de bonne longueur ? les images conviennent-elles ?).

# Mots fréquents : jeu automatique avec tracé, mots difficiles pour Liana, design enfant — 2 décembre 2026 (America/Toronto)

Branche claude/mots-frequents-auto. Demande du parent : retirer les mots trop faciles pour Liana; automatiser les étapes du jeu jusqu'au mot caché sans appuyer à chaque fois; à la dernière étape laisser revoir le mot 2 fois; à la 3e étape faire dessiner sur les lettres; design plus plaisant, enfantin et créatif (jeu et cahier).
Livré : (a) src/frequent-words.js + frequent-words.css : nouveau jeu (vue frequent-words, tuile « 🧩 Mots fréquents » inchangée). Étapes 1 et 2 automatiques (le mot est dit, chaque syllabe s'allume et se dit; trois ronds se remplissent pendant que l'enfant lit à voix haute). Étape 3 : l'enfant dessine sur les lettres (doigt ou Apple Pencil, trait arc-en-ciel); la suite arrive toute seule quand 60 % des lettres sont recouvertes; « Effacer » et « Passer » (après 25 s). Étape 4 : le mot disparaît; l'enfant l'écrit de mémoire; bouton « Revoir le mot » 2 fois (2,6 s chacune); en cas d'erreur, aide en couleur puis nouveau tracé et nouvel essai (3 essais). Fin : 5 autres mots / recommencer / retour. Progression et étoiles comme avant (+5 par groupe, 3 groupes par jour). Le jeu passe par la narration (voix de conteuse en ligne si prête, sinon voix de l'appareil). La Dictée magique n'est plus touchée. (b) Liana : liste réduite à 69 mots (6 lettres et plus + mots courts qui piègent : féminins, lettres doubles, muettes, accents) tirés de Nadon et Giasson; plus aucun petit mot ni mot court régulier (chat, beau, maman…). Mely-Ann : 152 mots de Nadon, des plus courts aux plus longs. (c) Cahiers PDF refaits (ops/printables/mots-frequents.mjs) : cartes en pastel, chouette, arc-en-ciel, 4 étapes (je regarde, je dis, je trace, j'écris), mot à cacher, « Je le sais ! », suivi et diplôme; 3 cahiers : Nadon (29 pages), Giasson (17 pages), Liana (15 pages, mots difficiles).
Preuves : 724 tests (liste de Liana, géométrie du tracé, cahiers); essai Chromium du jeu complet (5 mots : étapes automatiques, un petit trait ne suffit pas, tracé complet passe à l'étape suivante, 2 coups d'œil puis bouton désactivé, mot écrit accepté, position et étoile enregistrées, 0 erreur JS); captures du jeu et des PDF regardées. NON vérifié : iPad/Safari réels (dessin au doigt/Pencil, voix), impression sur papier.
En attente : le parent essaie sur tablette (le tracé est-il assez tolérant ? 60 % des lettres) et dit si le rythme des étapes automatiques convient.

# Mots fréquents : jeu et cahier à imprimer — 1 décembre 2026 (America/Toronto)

Branche claude/mots-frequents. Demande du parent (captures de pedagonet.com, listes de Nadon et de Giasson) : une page PDF à imprimer ou un jeu pour apprendre à décoder facilement ces mots fréquents et à les écrire.
Livré : (a) jeu « 🧩 Mots fréquents » (tuile du hub pour les deux filles, donc aussi dans la roue) : groupes de 5 mots, du plus court au plus long, joués dans la Dictée magique existante (le mot se lit, se découpe en syllabes, s'épelle, disparaît, puis l'enfant l'écrit). Mely-Ann : les 152 mots de Nadon; Liana : la liste plus difficile (mots de 6 lettres et plus ou à sons complexes, 217 mots). La position n'avance que si le groupe est terminé (« 5 autres mots » ou « Recommencer »); +5 étoiles par groupe terminé, 3 groupes par jour au plus (id freq:jour:n). (b) ops/printables/mots-frequents.mjs : cahier imprimable (page d'explication avec exemple « maman », 6 mots par page avec syllabes en deux couleurs, « Je lis » 3 ronds, tracer puis écrire de mémoire, page « Mon suivi » avec une case par mot, diplôme); sources citées (Nadon p. 137, Giasson p. 172). PDF produits hors dépôt : Nadon 29 pages (152 mots), Giasson 17 pages (79 mots); livrés au parent.
Preuves : tests unitaires (ordre et intégrité des listes, 6 mots par page, tous les mots présents au suivi, sources); suite 721 réussie; 4 suites navigateur réussies; essai Chromium : tuile présente et lot de 5 mots pour chaque fille, aucune erreur JS; PDF rendus et regardés page par page. NON vérifié : un groupe terminé de bout en bout sur tablette (avance de la position, étoiles), iPad réel, impression sur papier.
En attente : le parent dit si les listes (Nadon seule pour Mely-Ann; liste difficile pour Liana) conviennent, et si les PDF s'impriment bien.

# Sons de la famille : le parent (Mac) est la référence — 23 novembre 2026 (America/Toronto)

Branche claude/sons-reference-parent. Demande du parent : les sons modifiés sur sa connexion parent (Mac) doivent s'appliquer à toutes les autres tablettes, sans transfert une à une.
Livré : (a) ops/supabase/004-family-sounds.sql : tables famille_sounds et famille_sound_settings (RLS, service_role seulement), fonctions famille_put_sound / famille_delete_sound / famille_put_sound_settings; à lancer UNE FOIS dans le projet Supabase DÉDIÉ À LA FAMILLE (jamais Luxura ni un projet professionnel). (b) ops/server/sounds.mjs + runtime.mjs : POST /api/sounds/list|get (parent ou tablette autorisée « Appareil familial »), /put|delete|settings (parent connecté seulement; une tablette ne peut jamais écrire); même origine exigée; identifiants de sons validés, 400 Ko max par son, 120 sons max, durées 300 à 2000 ms; 503 sans détail si le stockage échoue. (c) src/sound-sync.js : « Enregistrer pour de bon », « remettre le son d'origine » et les durées partent vers le serveur dès que le parent est connecté; chaque tablette reprend la référence au démarrage, au réveil (au plus toutes les 5 min), remplace les sons modifiés, retire les sons retirés; une modification locale pas encore envoyée n'est jamais écrasée; sans réseau ou sans autorisation rien ne change. (d) bouton « ☁️ Mettre mes sons sur toutes les tablettes » dans « Les sons » (envoi unique des sons déjà enregistrés sur ce Mac, utile pour les modifications faites AVANT cette livraison). Le transfert par fichier reste disponible.
Preuves : 10 nouveaux tests (serveur : lecture/écriture, tablette sans droit d'écriture, refus sans connexion/origine/méthode, données invalides, 404/503; tablette : reprise, retrait, 401/réseau, protection de la modification locale, envoi groupé); suite 719 réussie; 4 suites navigateur réussies; page « Les sons » vérifiée (bouton présent, aucune erreur JS). NON vérifié : base Supabase réelle (script non lancé), vraie tablette/iPad, envoi réel d'un son.
Sans le script SQL, les routes répondent 503 et l'app reste comme avant (aucun effet visible).
En attente : le parent lance 004-family-sounds.sql dans Supabase (projet de la famille), puis sur le Mac (connecté en parent) touche « ☁️ Mettre mes sons sur toutes les tablettes »; chaque tablette doit être autorisée une fois (Parents → Appareil familial).

# Voyelles sans répétition (« e-e-e ») — 23 novembre 2026 (America/Toronto)

Branche claude/sons-voyelles-sans-repetition. Le parent entend une répétition du « e » quand il touche la lettre dans les histoires (et dans les autres histoires), et pointe la page « Les sons » (durée « 1,0 s »).
Cause : le lecteur de sons (phoneme-player + sound-stretch) étire chaque son enregistré à environ 1 s en répétant le milieu (30 % à 70 %) avec fondu. Les voyelles sont courtes (e 0,47 s, ou 0,55 s, a 0,53 s, i 0,37 s) : le milieu répété 2 à 3 fois s'entend « e-e-e ». Convient aux sons continus (chhhh, ssss, mmmm), pas aux voyelles.
Livré : seuls ch, s, z, j, f, v, m, n, r, l sont étirés (STEADY_SOUNDS). Toutes les voyelles (e, é, è, eu, a, i, o, u, ou, on, an, in, un, ui, y, w…) et les consonnes qui éclatent (p b t d k g) sont jouées telles qu'enregistrées; le réglage de durée a disparu pour elles dans « Les sons » et un ancien réglage enregistré est ignoré. Les enregistrements de la famille ne sont jamais étirés (inchangé).
Preuves : test unitaire (voyelles non étirables, consonnes continues à 1 s); suite 709 réussie; 4 suites navigateur réussies. NON écouté : la correction de l'oreille reste à confirmer par le parent sur l'appareil. Diagnostic fait par calcul (durées des fichiers, algorithme), pas à l'écoute.
En attente : le parent retouche le « e » dans une histoire et dit si la répétition a disparu; si elle reste, vérifier le mot « e » lu par la voix de l'appareil et l'enchaînement « Bravo » + page suivante.

# Son immédiat : la narratrice ne retarde plus la lecture — 22 novembre 2026 (America/Toronto)

Branche claude/son-immediat-narratrice. Le parent demande s'il doit y avoir du son dans la Dictée magique (syllabes et lettres touchées). Oui : chaque syllabe et chaque lettre touchée est lue. Hypothèse : mon changement « Même narratrice partout » faisait attendre la voix en ligne jusqu'à 0,7 s avant de laisser la voix de l'appareil parler; Safari peut refuser une lecture démarrée après un délai (la lecture doit démarrer dans le geste de l'enfant, comme le note speech.js).
Livré : OnlineNarrator ne fait plus aucune attente. Texte déjà connu de la narratrice douce (mémoire de la session, remplie par la lecture ou la préparation) : elle joue au moment du toucher. Texte inconnu : la voix de l'appareil parle immédiatement (synchrone) et la narratrice se prépare en arrière-plan pour la fois suivante. Mémoire de session : peekPage (story-voice.js).
Conséquence honnête : la première lecture de chaque texte, après chaque rechargement de l'app, est encore à la voix de l'appareil (sauf textes du catalogue préenregistré et pages des histoires de l'école, qui attendent la narratrice).
Preuves : tests unitaires (jeu synchrone, repli immédiat, exclusions, erreur audio, lecture refusée, arrêt, mémoire de session); suite 709 réussie; 4 suites navigateur réussies. NON vérifié : iPhone/iPad réels (cause réelle de l'absence de son non confirmée).
En attente : le parent réessaie la Dictée magique après rechargement et dit si le son revient; sinon vérifier le commutateur silencieux/volume de l'appareil, puis chercher une autre cause.

# Même narratrice partout — 22 novembre 2026 (America/Toronto)

Branche claude/meme-narratrice-partout. Demande du parent : « même narrateur partout ». Constat : la narratrice douce préenregistrée (voix « coral ») ne lit que les textes du catalogue; tout autre texte (mots, consignes, retours, messages) passait par la voix de l'appareil.
Livré : src/online-narrator.js, branché comme voix de secours du lecteur (reader) : pour un texte hors catalogue, l'app essaie d'abord la voix de conteuse en ligne (la même que les histoires de l'école; gardée dans l'appareil après la première fois), puis la voix de l'appareil si elle tarde (700 ms pour un mot ou une courte phrase, 2,5 s pour un texte plus long), est refusée ou échoue; la version en ligne arrivée en retard est gardée pour la fois suivante. Exclus : si le parent a choisi une voix de l'appareil dans « Voix de lecture » (la liste par défaut « Narratrice IA » reste le choix recommandé); les textes de moins de 2 ou plus de 600 caractères; la lecture phrase par phrase de repli des histoires (qui a déjà essayé la page entière).
Condition : même que les histoires de l'école — tablette autorisée (« Appareil familial », 90 jours) et configuration serveur valide (EDUC_STORY_VOICE_CONFIG avec tarif). Sinon tout reste en voix de l'appareil, sans erreur.
Coût : chaque texte distinct est payé une seule fois (gardé ensuite dans l'appareil), sous le plafond mensuel du code (40 $ CA).
Preuves : 6 tests unitaires (voix en ligne prête, serveur muet, retard, exclusions, arrêt, erreur audio); suite 708 réussie; 4 suites navigateur réussies. NON vérifié : voix en ligne réelle (le test du parent n'a pas encore été rapporté), Safari/iPad (lecture déclenchée après une attente réseau : le navigateur peut la bloquer, auquel cas la voix de l'appareil prend le relais).
En attente : résultat du test « Tester la voix en ligne » et écoute sur la tablette.

# Redéploiement après la mise à jour du tarif de la conteuse — 22 novembre 2026 (America/Toronto)

Branche claude/redeploiement-tarif. Le parent a approuvé les montants (taux CA/USD max 1,40; marge 10 %; frais 0,001 $; tarif voix 15 $ US par million de caractères; coûts fixes mensuels 1 $; validité jusqu'au 22 février 2027; plafond mensuel du code 40 $ CA) et a mis à jour EDUC_STORY_VOICE_CONFIG sur Vercel (capture : « Updated 1m ago », Production). Cette PR ne change aucun code : elle provoque le déploiement de production qui lit la nouvelle valeur.
Preuves : capture Vercel. À vérifier : statut du déploiement, puis « Tester la voix en ligne » sur la tablette, puis lecture d'une histoire de l'école.
Tarif de 15 $ US par million de caractères : estimation à vérifier sur la page de prix du fournisseur. Les montants expirent le 22 février 2027 (renouveler pricing.validUntil et pricingReviewedAt).
En attente : résultat du test sur la tablette; qualité de la voix à l'écoute.

# Voix de conteuse : tarif propre à EDUC_STORY_VOICE_CONFIG — 22 novembre 2026 (America/Toronto)

Branche claude/tarif-voix-conteuse. Le test du parent affiche : « Il manque : EDUC_VOICE_CONFIG.rates.ttsMillionCharsMicros, EDUC_VOICE_CONFIG.pricing ». Les variables EDUC_OPENAI_API_KEY, EDUC_VOICE_CONFIG et EDUC_STORY_VOICE_CONFIG existent sur Vercel (Production); la tablette est reconnue par le serveur.
Livré : le serveur de la conteuse lit rates.ttsMillionCharsMicros, pricing et otherCostsMicros d'abord dans EDUC_STORY_VOICE_CONFIG, sinon dans EDUC_VOICE_CONFIG. EDUC_VOICE_CONFIG (conversation, séances, vérification orale) n'a donc pas à être modifiée pour activer la conteuse. otherCostsMicros doit rester < 40 000 000 (plafond mensuel du code). Le message du test nomme les champs manquants (rates.ttsMillionCharsMicros, pricing, otherCostsMicros).
Preuves : tests unitaires (tarif propre suffisant, consentement requis, plafond respecté, réservation avec otherCostsMicros de la conteuse); suite 702 réussie. Non vérifié : appel réel au fournisseur de voix et au registre du budget.
Décision du parent requise (montants financiers; aucun taux inventé) : fxPpm (taux CA/USD maximal), bufferPpm (marge), feeMicros (frais par appel), pricingReviewedAt, validUntil (échéance future), rates.ttsMillionCharsMicros (USD micro par million de caractères), otherCostsMicros (coûts fixes mensuels prévus).
En attente : le parent approuve ou corrige les montants; mise à jour de EDUC_STORY_VOICE_CONFIG sur Vercel; redéploiement; nouveau test.

# Redéploiement après l'ajout de EDUC_STORY_VOICE_CONFIG — 22 novembre 2026 (America/Toronto)

Branche claude/redeploiement-voix. Capture du parent : la variable EDUC_STORY_VOICE_CONFIG (Production) n'a été ajoutée que « il y a 2 minutes »; les déploiements précédents ne la contenaient donc pas (cause probable du refus « story_voice_unavailable »). Cette PR ne change aucun code : elle provoque un déploiement de production qui lit la variable.
Preuves : capture Vercel (liste des variables). À vérifier : statut Vercel du nouveau commit, puis « Tester la voix en ligne » sur la tablette.
En attente : résultat du test; si « Il manque : … » persiste, ajouter l'élément nommé (EDUC_VOICE_CONFIG tarifs, clé de voix, registre) puis redéployer.

# Récompenses lues par la conteuse; test de la voix en ligne plus précis — 22 novembre 2026 (America/Toronto)

Branche claude/recompense-voix-conteuse. Constat du parent : (1) l'écran « Récompense obtenue » est lu par une voix différente de la narratrice douce; (2) le test « Tester la voix en ligne », une fois la tablette reconnue (connexion parent), répond « story_voice_unavailable » : le serveur n'est pas prêt.
Livré : (a) l'écran de récompense et son message « On continue pour… » utilisent la lecture de conteuse (tellText : voix en ligne quand elle est active, sinon voix de l'appareil avec expression); fermer l'écran arrête la lecture. Les phrases contiennent le prénom et le nombre d'étoiles : la voix en ligne les génère donc à la demande (texte court, gardé ensuite dans l'appareil). La voix préenregistrée « Narratrice IA » n'existe que pour un catalogue fixe de textes. (b) le serveur renvoie, avec « story_voice_unavailable », la liste des NOMS des éléments manquants (EDUC_STORY_VOICE_CONFIG, EDUC_OPENAI_API_KEY, EDUC_VOICE_CONFIG.rates.ttsMillionCharsMicros, EDUC_VOICE_CONFIG.pricing, registre du budget), sans aucune valeur; le test du parent les affiche (« Il manque : … »).
Preuves : tests unitaires (noms manquants, aucune valeur secrète dans la réponse); suite 701 réussie; 4 suites navigateur réussies. Non vérifié : écran de récompense avec la voix en ligne; tablette réelle.
En attente : le parent relance « Tester la voix en ligne » (après déploiement) et transmet la liste « Il manque : … »; ajout du ou des éléments sur Vercel puis redéploiement.

# Raison du repli de la voix en ligne affichée à la lecture — 21 novembre 2026 (America/Toronto)

Branche claude/raison-repli-voix. Le parent constate que « Tester la voix » (voix de l'appareil, panneau « Aide pour la voix », voix Shelley fr-CA) est parfaite, mais que les histoires de l'école restent lues par la voix de l'appareil : la voix en ligne n'est pas utilisée et la cause était invisible.
Livré : en mode adulte, pendant la lecture d'une histoire de l'école, le message de lecture ajoute « Voix en ligne non utilisée : <cause> » (tablette non reconnue, serveur non prêt, budget, limite, fournisseur, réseau). La cause est gardée par src/story-voice.js (storyVoiceIssue).
Preuves : test unitaire (cause gardée, effacée à la remise à zéro); suite 700 réussie; 4 suites navigateur relancées. Non vérifié : affichage sur la tablette; cause réelle du refus encore inconnue.
En attente : le parent relit une histoire de l'école en mode adulte et transmet le message affiché.

# Bouton « Tester la voix en ligne » — 21 novembre 2026 (America/Toronto)

Branche claude/test-voix-en-ligne. Le parent ne perçoit aucune différence entre « Les histoires » et « Histoires de l'école » après le redéploiement 686d119 : la lecture retombe probablement sur la voix de l'appareil, et rien n'indiquait pourquoi.
Livré : en mode adulte, page des histoires de l'école, bloc « Voix de la conteuse » : bouton « 🔎 Tester la voix en ligne » (un seul appel court, texte « Il était une fois. ») qui affiche la cause : tablette non reconnue (activer « tablette de la famille »), serveur non prêt (variable EDUC_STORY_VOICE_CONFIG, clé, tarifs EDUC_VOICE_CONFIG ou registre budgétaire), budget, limite, fournisseur, réseau; ou « fonctionne ». Relance aussi la voix en ligne (efface la pause après refus).
Preuves : test unitaire des 4 cas (refus serveur, tablette non reconnue, succès, réseau); suite 699 réussie; deux suites navigateur réussies. Non vérifié : affichage sur la tablette.
En attente : le parent appuie sur le bouton et transmet le message affiché.

# Activation de la voix de conteuse : redéploiement — 21 novembre 2026 (America/Toronto)

Branche claude/activation-voix-conteuse. Le parent a saisi la variable EDUC_STORY_VOICE_CONFIG (Production) sur Vercel; la production affichait encore le commit 912952c (créé avant la variable). Cette PR ne change aucun code : elle sert à provoquer un nouveau déploiement de production, qui lit les variables d'environnement.
Preuves : capture du parent (déploiement Ready sur 912952c). À vérifier après fusion : statut Vercel « success » du nouveau commit, puis essai sur la tablette.
En attente : le parent confirme que la variable est bien sauvegardée (liste Environment Variables); tablette de la famille activée; essai d'une histoire de l'école. Si la voix reste celle de l'appareil : vérifier le code de refus (401 non connecté, 503 variable absente, tarifs de EDUC_VOICE_CONFIG, registre famille_reserve_voice).

# Compléments de 10 : assembler 2 chiffres ou plus — 21 novembre 2026 (America/Toronto)

Branche claude/complements-assembler-10. Précision du parent sur la feuille « Les compléments de 10 » : « elle doit assembler les chiffres qui donnent 10, ex. 7 et 3, et 5, 3, 2 donne 10 ». Cela remplace mon hypothèse précédente (seulement deux cases).
Livré : (a) règle : un groupe = 2 à 5 cases dont la somme fait exactement 10 (7 et 3; 5, 3 et 2; 4, 4 et 2; 0 et 10); la somme en cours s'affiche à mesure (« 5 + 3 = 8 »); dès que la somme fait 10 le groupe se colorie de la même couleur et la voix dit « 5 plus 3 plus 2 égale 10 »; si la somme dépasse 10, message d'aide (« 9 + 8 = 17 : ça dépasse 10 ») et la sélection s'efface. (b) Consigne affichée : « Assemble les chiffres qui font 10 ensemble et colorie-les de la même couleur (par exemple 7 et 3, ou 5, 3 et 2). » (c) L'indice propose d'abord une paire, puis 3, 4 ou 5 cases; la feuille est finie quand plus aucun groupe de 2 cases ou plus ne fait 10. (d) « Nouvelle feuille » fabrique des groupes de 2 ou 3 chiffres. Les cases d'un groupe n'ont pas à se toucher (non précisé par le parent).
Preuves : tests unitaires (groupes valides et invalides, recherche de groupes de 2 à 5 cases); essai Chromium : 5 + 3 + 2 et 4 + 4 + 2 acceptés, 9 + 8 refusé avec conseil, les deux feuilles (école et nouvelle) jouées jusqu'au bout (33 et 27 groupes, +5 étoiles), 0 erreur JS. Non essayé sur iPad ni au crayon.
Note : le jeu de cartes « Les compléments de 10 » (Memory) reste en paires (3 ↔ 7); à étendre aux trios si le parent le souhaite.
En attente : le parent confirme si les cases d'un groupe doivent se toucher; Apple Pencil.

# Vraie voix de conteuse pour les histoires de l'école (en ligne, à activer) — 21 novembre 2026 (America/Toronto)

Branche claude/voix-conteuse-serveur. Le parent a choisi la « vraie voix de conteuse » (la voix douce « coral » des autres narrations) pour les histoires de l'école, pour les deux filles, et accepte l'envoi du texte d'une page au fournisseur de voix. Le dépôt humanize-kit (examiné) ne traite que du texte écrit : aucun apport pour la voix.
Livré : (a) serveur : POST /api/voice/story (ops/server/story-voice.mjs, branché dans runtime.mjs) : texte d'UNE page (2 à 600 caractères, aucun enfant, aucun audio d'enfant), même modèle, voix « coral » et consignes de conteuse (STORY_INSTRUCTIONS + storyCue) que le catalogue de narration, débit .88; parent connecté ou tablette enregistrée de la famille; budget durable partagé (famille_reserve_voice, borne haute au tarif par million de caractères, jamais remboursé comme les autres voix payantes); réponse MP3 validée (ID3 ou trame MPEG, 1 Ko à 3 Mo); rien conservé côté serveur. Désactivé par défaut : exige EDUC_STORY_VOICE_CONFIG = {"enabled":true,"parentConsent":true} (variable à ajouter par le parent sur Vercel) en plus de EDUC_OPENAI_API_KEY, des tarifs valides de EDUC_VOICE_CONFIG (rates.ttsMillionCharsMicros, pricing, otherCostsMicros) et du registre budgétaire Supabase. Il n'active ni ne modifie la conversation vocale et ne touche à aucun indicateur de consentement, budget ou rétention de celle-ci. (b) tablette : src/story-voice.js : chaque page lue est gardée dans l'appareil (IndexedDB atelier-mots-histoires; payée une seule fois), la page suivante se prépare pendant la lecture, pause/reprise et arrêt fonctionnent, surlignage approximatif; si le serveur refuse (non activé, non connecté, budget) ou sans réseau, la lecture retombe sur la voix de conteuse de l'appareil (livrée plus tôt) et le serveur n'est pas rappelé pendant 2 minutes à 1 heure selon le motif.
Preuves : 4 tests serveur (faux fournisseur, faux budget : voix et consignes, refus, budget avant l'appel payant, MP3 invalide) et 3 tests tablette; essai Chromium avec un faux serveur : lecture par la voix en ligne, 2 appels (page + page suivante), 2 pages gardées, relecture sans appel; refus 503 : repli sur la voix de l'appareil; 0 erreur JS. NON vérifié : appel réel à OpenAI et réservation réelle au registre Supabase (aucune clé ni accès d'ici); qualité de la voix non écoutée.
Pour l'activer (parent) : Vercel, projet educ-ecole, Settings, Environment Variables : ajouter EDUC_STORY_VOICE_CONFIG avec la valeur {"enabled":true,"parentConsent":true} (Production), puis redéployer; sur chaque tablette, activer « tablette de la famille » (parent connecté) pour que l'accès serveur soit permis hors session parent.
En attente : activation par le parent; essai réel sur l'iPad (première page : quelques secondes d'attente); si la fonction renvoie « rate_limit » ou « budget_unavailable », vérifier la fonction SQL famille_reserve_voice.

# Voix de conteuse pour les histoires de l'école — 21 novembre 2026 (America/Toronto)

Branche claude/narratrice-conteuse. Demande du parent : il n'aime pas la narratrice des histoires de l'école; il veut une voix plus douce, façon conte pour enfants, avec expression et émotion, pour les deux filles.
Constat : les histoires de l'école sont des textes privés importés sur l'appareil; elles ne sont pas dans le catalogue de narration préenregistrée (voix « coral », consignes de conteuse, narration-catalog.mjs). Elles sont donc lues par la voix de l'appareil, sans expression. La voix préenregistrée ne peut pas être générée pour ces textes depuis cette session (clé OpenAI et tâche de génération sur le serveur, et envoi du texte du livre à un fournisseur externe : décision du parent requise).
Livré : (a) src/storyteller.js : lecture phrase par phrase avec expression et pauses selon le sens : narration douce (débit .82, ton .97, volume .85), question (ton plus haut), exclamation, paroles entre « » lues à part sans les guillemets (la suite « dit-il » reste en narration, courte pause), suspense (« ... », plus lent et plus bas), chuchotement (parenthèses, « chut », volume .62); pauses de .5 à .9 s; tout reste doux (débit .76-.88, ton .92-1.1, volume ≤ 1). (b) ReadingSpeaker accepte maintenant hauteur et volume par phrase. (c) Les pages des histoires de l'école sont lues ainsi pour les deux filles (tellText dans app.js, surlignage conservé, pause/reprise et arrêt respectés). (d) En mode adulte, page des histoires de l'école : bloc « Voix de la conteuse » : choix de la voix française de l'appareil (mémorisé) et « Écouter un exemple »; conseil iPad pour télécharger une voix « améliorée » ou « premium » (Amélie, Chantal).
Preuves : 5 tests unitaires (classement, découpage et positions, réplique et suite, paramètres doux, enchaînement/arrêt); essai Chromium avec voix simulées pour les deux filles : chaque phrase reçoit son débit, ton et volume, voix choisie mémorisée, 0 erreur JS. Non écouté par un humain; le timbre reste celui de la voix de l'appareil. Non essayé sur iPad réel.
En attente : le parent essaie sur l'iPad (voix premium, exemple) et dit si ça convient; décision : générer des MP3 de conteuse (voix « coral ») pour les histoires de l'école? (envoie le texte à OpenAI, coût, clé du serveur à confirmer).

# Roue : arrêt sur du blanc (Safari) — 21 novembre 2026 (America/Toronto)

Branche claude/roue-arret-juste. Signalement du parent (capture, probablement Safari : emojis Apple) : « les cases sont vides, certaines arrivent toujours dans le blanc de la roulette » : le résultat s'affiche à côté mais le rouleau est vide.
Constat : dans Chromium, 48 arrêts testés (4 tailles d'écran, 4 catégories, densités 1 à 3) tombent tous sur la bonne case, 3 cases visibles. Le défaut n'est donc pas reproductible ici; cause probable : Safari n'actualise pas toujours l'affichage d'un long rouleau animé par transition CSS (couche composée vide après la transition). Aucun moteur WebKit n'est disponible dans cet environnement : correction non prouvée sur Safari.
Livré : (a) animation dessinée image par image (requestAnimationFrame, même courbe que les tic-tic du son, translate3d) au lieu d'une transition CSS; (b) à l'arrêt, le rouleau est reconstruit avec seulement les 3 cases visibles (précédente, tirée, suivante) et remis à zéro : plus de grand décalage à afficher; (c) filet de sécurité : l'arrêt se règle aussi par minuterie si l'animation est interrompue (onglet en arrière-plan); (d) hauteur des cases fixée, couche d'affichage isolée (isolation, translateZ), backface-visibility.
Preuves : 48 arrêts vérifiés dans Chromium (case au centre = résultat annoncé, 3 cases visibles); tests unitaires et suites navigateur (voir PR). Non essayé sur Safari/iPad réels.
En attente : le parent confirme sur Safari si le rouleau s'arrête maintenant toujours sur une case visible.

# Feuilles de l'école à colorier : doubles et compléments de 10 — 21 novembre 2026 (America/Toronto)

Branche claude/feuilles-ecole-doubles-complements. Retour du parent sur les jeux de cartes : « ça doit être représenté comme à l'école, comme sur les photos ». Les cartes restent (jeux pour la mémoire) mais l'entrée principale est maintenant la feuille de l'école.
Livré : dans « Mémoire des nombres » (maths de Liana, roue), section « Les feuilles de l'école, à colorier » (src/worksheets.js + .css) : (1) « Les compléments de 10 » : les deux grilles 7×5 de la photo (nombres de 0 à 10 dont 0 et 10), consigne : colorier de la même couleur les deux cases qui font 10; (2) « Les doubles » : les deux grilles de la photo, avec les cases noires, et la consigne telle qu'imprimée (« Colorie les trois cases correspondantes de la même couleur pour les doubles (les deux termes et la somme). »). Elle touche les cases (deux, ou trois pour les doubles); si le groupe est bon, les cases se colorient de la même couleur (crayon suivant automatique, crayons au choix, « Défaire », 3 indices qui font briller un groupe) et la voix douce dit l'égalité; sinon un message l'aide (« 4 + 4 = 8 : cherche la case 8 »); la feuille se termine quand il ne reste aucun groupe possible (+5 étoiles, 3 feuilles par jour et par sorte au plus). « Nouvelle feuille » fabrique d'autres pages dans le même format. Le nom de l'enfant est écrit sur « Nom : ».
Transcription : les quatre grilles viennent des deux photos (la feuille des doubles redressée); vérifié : chaque grille de doubles se couvre exactement par 11 trios (33 cases), ce qui confirme la lecture. Les photos ne sont pas copiées dans le dépôt, seulement les nombres. Hypothèse à confirmer : la consigne de la feuille des compléments n'est pas sur la photo (texte écrit par moi); les cases ne sont pas obligées d'être voisines (la feuille des doubles ne le dit pas).
Preuves : 3 tests unitaires (grilles, règles, couverture); essai Chromium pour Liana : menu, les deux feuilles jouées jusqu'à la fin (erreur volontaire, indice, +5 étoiles, « Nouvelle feuille »), 0 erreur JS. Non essayé sur iPad ni avec l'Apple Pencil (coloriage au toucher seulement). Police manuscrite des compléments dépend de l'appareil.
En attente : le parent confirme la consigne des compléments et si les cases doivent être voisines; veut-il le coloriage au crayon (Apple Pencil) plutôt qu'au toucher?

# Jeux de mémoire : doubles et compléments de 10 (Liana) — 21 novembre 2026 (America/Toronto)

Branche claude/memoire-doubles-complements. Demande du parent (photos de deux feuilles de l'école, « Les compléments de 10 » et « Les doubles ») : un jeu de cartes où Liana jumelle les doubles, un autre où elle jumelle les deux nombres qui font 10; attrayant, pour travailler sa mémoire, car elle a beaucoup de difficulté à se rappeler.
Livré : tuile « Mémoire des nombres » (🧠) dans les maths de Liana et dans la roue (src/memory-pairs.js + .css). Deux jeux façon Memory : « Les doubles » (cartes « 4 + 4 » et « 8 », avec points; 9 paires) et « Les compléments de 10 » (cartes « 3 » et « 7 » avec cadre de dix coloré; 6 paires, 0↔10 à 5↔5). Pensé pour la mémoire : regard de départ (les cartes sont visibles quelques secondes), indices (2 par partie, les deux cartes brillent sans être retournées), jamais de punition, la voix de l'appareil dit l'égalité à chaque paire trouvée (« 4 plus 4 égale 8 »); les paires oubliées reviennent aux parties suivantes tant qu'elles ne sont pas retenues (boîtes de Leitner, retenue après deux réussites du premier coup); le nombre de paires monte ou baisse selon la réussite (3 à 8 pour les doubles, 3 à 6 pour les compléments). « Mes trucs pour retenir » : une image par paire (👀 1+1, 🐱 2+2, 🐞 3+3, 🕷️ 4+4, 🖐️ 5+5, 🥚 6+6, 📅 7+7, 🕷️🕷️ 8+8, 10+10 moins 2 pour 9+9; doigts levés et baissés pour les compléments), à toucher pour entendre. +5 étoiles par partie terminée, 3 parties par jour et par jeu au plus. Progrès gardés sur l'appareil (atelier-mots-paires-v1).
Preuves : 3 tests unitaires (paires justes, paquet et jumelage, boîtes et niveaux); essai Chromium pour Liana : menu, trucs, les deux jeux de bout en bout avec une erreur volontaire et un indice, +5 étoiles, progrès sauvegardé, 0 erreur JS; l'écran tient en 820 px de haut. Les feuilles de l'école ne sont pas copiées : seuls les faits (doubles de 1 à 9, compléments de 10) sont utilisés. Non essayé sur iPad réel; l'efficacité pour la mémoire de Liana reste à observer.
En attente : le parent dit si Mely-Ann doit avoir une version (compléments de 10 plus doux); retour sur la difficulté.

# Réduction du bruit ambiant — 21 novembre 2026 (America/Toronto)

Branche claude/bruit-ambiant. Demande du parent : isolation du bruit ambiant pour les enregistrements.
Livré : laboratoire des sons : « Réduction du bruit ambiant » Aucune / Normale (défaut) / Forte, mémorisée sur l'appareil (atelier-mots-denoise). Deux étages : (1) suppression de bruit demandée au navigateur (contrainte noiseSuppression) quand la réduction est active; (2) soustraction spectrale maison (src/denoise.js) : coupe-bas à 90 Hz, profil de bruit appris dans les moments les plus calmes de la prise, gain par fréquence avec plancher −22 dB, lissage; la prise nettoyée est coupée aux silences, normalisée et gardée en WAV 16 bits (lisible partout, indépendant du format de l'appareil). Si le nettoyage échoue ou vide la prise, la prise d'origine est gardée. Tout est local à l'appareil.
Preuves : signal de test (souffle + voyelle) : bruit −16 dB et voix −0,5 dB en Normale, −22 dB et −0,7 dB en Forte; essai Chromium avec un micro simulé bruyant : écart voix/bruit de fond 23 dB (Aucune), 56 dB (Normale), 63 dB (Forte), fichier WAV de 236 Ko, 0 erreur JS; 2 tests unitaires. Non essayé sur iPhone réel; non écouté par un humain (risque d'une voix un peu « métallique » en Forte).
Limites : un bruit qui ressemble à la voix (autre personne, télévision) n'est pas retiré; la prise doit contenir quelques instants calmes pour apprendre le bruit.
En attente : le parent essaie sur l'iPhone et dit s'il préfère Normale ou Forte.

# Sensibilité du micro — 21 novembre 2026 (America/Toronto)

Branche claude/sensibilite-micro. Demande du parent : pouvoir régler la sensibilité du micro sur l'appareil.
Livré : dans le laboratoire des sons, « Sensibilité du micro » : Normale (×1), Forte (×3), Très forte (×8), mémorisée sur l'appareil (atelier-mots-mic-gain), et « Tester le micro » : 6 secondes de barre de niveau sans rien enregistrer, puis un verdict (rien entendu / très peu / entend bien). Le réglage matériel du micro n'est pas modifiable depuis une page web : le son est amplifié numériquement (gain puis compresseur contre la saturation, src/mic-graph.js) avant d'être enregistré; la barre montre le niveau après amplification. Si l'appareil ne sait pas faire ce montage audio, le micro est enregistré tel quel.
Preuves : essai Chromium avec un micro simulé très faible (0,01) : barre 2 % (×1), 5 % (×3), 14 % (×8), verdicts corrects, enregistrement amplifié proposé, réglage mémorisé, 0 erreur JS; 2 tests unitaires. Non essayé sur iPhone/Safari réels (création du flux amplifié à confirmer).
En attente : le parent essaie « Tester le micro » sur l'iPhone et dit quelle sensibilité convient.

# Enregistrement : fin des sons vides sur iPhone — 21 novembre 2026 (America/Toronto)

Branche claude/micro-son-vide. Signalement du parent (iPhone) : « pas de message, simplement un nouveau son vide ».
Cause probable trouvée : la coupe automatique du silence (trimSilence, src/sound-stretch.js) avait un seuil fixe de 0,02; un enregistrement faible (micro d'iPhone) était coupé en entier et il restait un son d'un échantillon, sans message. Autres risques traités : un contexte audio encore ouvert peut rendre le micro muet sur iOS; fragments mp4 de Safari avec la livraison toutes les 250 ms.
Livré : seuil relatif (jamais plus de 6 % de la crête) puis amplification; détection d'un enregistrement muet ou de moins de 0,25 s avec un message clair, sans proposer de prise vide; barre de niveau en direct pendant l'enregistrement (on voit si le micro entend) et message « Je n'entends rien… » après 1,6 s de silence; contexte audio de lecture fermé avant d'enregistrer (PhonemePlayer.release); micro demandé sans suppression de bruit ni annulation d'écho, gain automatique gardé; plus de livraison par tranches de 250 ms; la prise s'écoute avec le même traitement que le son final (ce qu'on entend est ce qui sera gardé).
Preuves : essai Chromium avec trois micros simulés : normal (barre 53 %, prise proposée), très faible 0,01 (barre 2 %, prise proposée et audible après amplification), muet (aucune prise, message clair); 2 tests unitaires; tests et suites navigateur (voir PR). Non essayé sur iPhone/Safari réels : cause iOS à confirmer par le parent (barre de niveau et message).
En attente : le parent réessaie sur l'iPhone et dit si la barre de niveau bouge et quel message s'affiche.

# Enregistrement en deux temps et voix douces — 21 novembre 2026 (America/Toronto)

Branche claude/prise-et-voix-douce. Demande du parent : bouton d'enregistrement à droite, un bouton pour écouter, et si satisfaite on rappuie pour l'enregistrer pour de bon; les sons d'origine ne sont pas bons; s'assurer que toutes les voix de l'app sont la voix douce.
Livré : (a) laboratoire des sons : le micro est à droite de chaque ligne; un enregistrement devient une « prise » qui n'est PAS gardée : « ▶ Écouter ma prise », « ✓ Garder » (enregistrement final, vérifié lisible), « ✕ » pour jeter; refaire avec le micro remplace la prise; la ligne tient sur un écran de 390 px. (b) Voix douces : audit de toutes les voix. Narration MP3 : voix « coral », consignes féminine douce (narration-catalog.mjs); contrôle vocal serveur : « nova » à 0,85; tuteur IA en direct : consigne « ton féminin doux » (pedagogy.mjs); voix de l'appareil (mots du défi, roue, matières) : français canadien naturel et féminin d'abord, débit .88, hauteur .94, volume .9 (speech.js). Corrigé : l'anglais utilisait une voix brute; il choisit maintenant une voix anglaise douce (canadienne ou américaine, naturelle, féminine) avec les mêmes réglages doux.
Non vérifié : la voix en direct du tuteur IA (identifiant de voix fixé chez le fournisseur, non lisible d'ici); les sons d'origine (MP3) restent ceux de l'app tant que le parent ne les remplace pas par sa voix.
Preuves : essai Chromium (micro simulé) : enregistrer, prise écoutable, rien gardé avant « ✓ Garder », gardé ensuite, prise jetée = rien gardé; tests de choix des voix; tests et suites navigateur (voir PR). Non essayé sur iPhone/iPad réels.
En attente : le parent réenregistre les sons d'origine à sa voix puis les envoie aux tablettes (Envoyer / Recevoir des sons).

# Transfert des voix enregistrées entre appareils — 21 novembre 2026 (America/Toronto)

Branche claude/transfert-sons. Signalement du parent : « elle ne s'enregistre pas sur le serveur quand je le refais » (voix enregistrées dans le laboratoire des sons).
Constat : par conception (src/sound-bank.js), les voix ne sont gardées que dans l'appareil (IndexedDB), jamais sur un serveur; une voix faite sur l'iPhone n'existe donc pas sur les tablettes. Aucun stockage serveur pour les sons n'existe dans le code (le serveur ne gère que la sauvegarde des réponses, avec compte parent). Je n'ai pas pu en créer un : le seul projet Supabase accessible depuis cette session est « Luxura's Project » (service professionnel, non touché, AGENTS.md); la base familiale n'est pas accessible d'ici (voir ACCESS-RUNBOOK.md).
Livré : transfert sans serveur : « Envoyer mes sons à une autre tablette » (fichier sons-atelier-AAAA-MM-JJ.json partagé par la feuille de partage de l'appareil ou téléchargé) et « Recevoir des sons » (importe le fichier sur l'autre tablette, durées d'étirement comprises). L'import ne garde que les sons connus, de taille raisonnable, et refuse tout fichier qui n'est pas de l'Atelier. Le contenu reste privé : jamais dans le dépôt.
Preuves : 2 tests unitaires (aller-retour identique, fichier refusé); essai Chromium avec deux profils : enregistrement sur A, export, réception sur B (↩ présent), fichier invalide refusé, 0 erreur JS. Non essayé sur iPhone/iPad réels (feuille de partage iOS).
Piste serveur (non faite) : stockage des voix avec le compte parent sur la base familiale; exige l'accès à la base de l'école (Supabase personnel) et un point d'entrée authentifié.
En attente : le parent confirme si le transfert par fichier suffit, ou s'il veut le stockage serveur (accès à la base de l'école à fournir).

# Enregistrement des sons sur iPhone — 21 novembre 2026 (America/Toronto)

Branche claude/enregistrement-sons-iphone. Signalement du parent (capture iPhone, laboratoire des sons) : « les sons ne s'enregistrent pas ».
Constat : l'enregistrement fonctionne dans Chromium avec un micro simulé (enregistré dans IndexedDB, bouton ↩ affiché). Je n'ai pas pu reproduire le défaut sur Safari/iPhone (aucun appareil). Défauts trouvés dans le code : toutes les erreurs étaient avalées en silence et le message d'état était effacé par le rafraîchissement de la page; aucun format choisi pour Safari; aucune vérification que l'enregistrement se relit.
Livré : format choisi selon l'appareil (audio/mp4 sur Safari, webm sinon), données reçues toutes les 250 ms; chaque étape est annoncée dans un bandeau fixe (« Autorise le micro… », « Je t'écoute… », « Je range ta voix… », « ✓ Ta voix est enregistrée »); l'enregistrement n'est gardé que s'il se relit vraiment (décodage vérifié), sinon message clair; messages d'erreur précis (micro refusé avec les étapes Safari, aucun micro, enregistrement vide, impossible de garder, navigation privée, ouverture dans une autre application).
Preuves : essai Chromium (micro simulé) : démarrage, arrêt, enregistrement gardé, message final; tests unitaires et suites navigateur (voir PR). Non essayé sur iPhone/Safari réel : à confirmer par le parent avec le message affiché.
En attente : le parent réessaie sur l'iPhone et donne le message affiché si ça ne marche toujours pas.

# Défi 3 secondes : liste plus difficile pour Liana — 20 novembre 2026 (America/Toronto)

Demande du parent : enlever ce qui est trop simple pour une enfant de 8 ans (elle, les, plus, à, a…), garder les sons doubles et plus (comme « avion »).
Livré : Liana n'a plus les petits mots faciles; sa liste garde les mots à sons doubles ou complexes (ou, on, an, en, in, ch, gn, oi, eu, au, eau, ai, ill, ph, qu, gu, tion…) ou de 6 lettres et plus, tirés de Nadon, de Giasson et des mots des leçons de sons (5 à 10 lettres) : 217 mots. Mely-Ann garde la liste Nadon complète (152 mots). Règle dans src/word-challenge.js (isHardWord, olderWords); mots du livre importés non inclus pour l'instant.
Preuves : test unitaire (elle, les, plus, à, a, le, la, un, et, je, tu, il, son, sa, ma absents; avion, vouloir, prendre, pouvoir, donner, maison, jamais présents; Mely-Ann inchangée).
En attente : retour du parent sur le niveau (trop facile ou trop difficile) et sur le temps de 3 secondes.

# Anglais, histoire, sciences — 20 novembre 2026 (America/Toronto)

Branche claude/matieres-anglais-histoire-sciences (inclut le défi 3 secondes, le nouvel écran des filles et la roue). Demande du parent : ajouter anglais, histoire et sciences pour les deux filles; le parent donnera la matière.
Livré : src/subjects.js + .css; bloc « Mes autres matières » (🇬🇧 Anglais, 🏛️ Histoire, 🔬 Sciences) sur l'écran de chaque fille et dans la roue (catégorie « Autres matières »). Page d'une matière : liste de leçons; chaque paragraphe a un bouton 🔊 (voix de l'appareil; les phrases marquées « en: » se disent en anglais, en-US); questions à choix une à la fois (« Essaie encore ! » sans pénalité de forme, « Bravo ! » puis la suivante); +5 étoiles une seule fois par leçon si toutes les réponses sont justes du premier coup (événement matiere:matière:n dans l'historique du profil). Sans contenu, la page dit « arrive bientôt » (rien de faux ni de vide). Contenu gardé sur l'appareil par fille et par matière (atelier-mots-subjects-v1), jamais dans le dépôt.
Format d'un fichier de matière (import adulte sur la page de la matière, mode Adulte) : « # Anglais » (ou Histoire, Sciences); « pour: Liana » ou « pour: Mely-Ann » (sinon les deux); « ## Titre de la leçon »; des paragraphes; « en: phrase anglaise »; « ? Question | bonne réponse | autre | autre ».
Preuves : 3 tests unitaires du format; essai Chromium pour les deux filles : page vide, import simulé dans le stockage, leçon, quiz, +5 étoiles, 0 erreur JS. Import par le sélecteur de fichier non essayé de bout en bout (même code que celui des histoires). Non essayé sur iPad réel.
En attente : la matière du parent (anglais, histoire, sciences; par année).

# Roue des surprises (machine à sous) — 20 novembre 2026 (America/Toronto)

Branche claude/defi-3-secondes (même PR). Demande du parent : une roue façon machine à sous, avec toutes les tuiles et tous les liens de sites, où la fille choisit la matière, tourne la roue et entre directement où elle s'arrête; bien imagée, avec un aperçu à côté; au bas de la page d'accueil de chaque fille, remodelée pour chacune.
Livré : src/activity-wheel.js + .css; section « Ma roue des surprises » au bas de l'écran de chaque fille; elle lit les vraies tuiles de l'écran (aucune liste en double); choix de la matière (Tout, Lire et écrire, Les maths, Écouter, École); un rouleau défile et ralentit (3,4 s) puis s'arrête sur une activité, un panneau d'aperçu à côté montre l'image, la matière et une phrase; « Y aller ! » ouvre l'activité (les liens de l'école s'ouvrent dans un nouvel onglet), « Encore » retourne. Mely-Ann : rose et papillon; Liana : violet et licorne. Sans animation si le système demande moins de mouvement. Aucun son pour l'instant.
Preuves : essai Chromium pour les deux filles (tirage, entrée dans l'activité, 0 erreur JS); test unitaire du rouleau (arrêt sur la cible, pas de doublon voisin); vidéos d'aperçu remises au parent. Non essayé sur iPad réel.
Sons : tic-tic synchronisés avec le ralentissement du rouleau (courbe du CSS), ronron qui descend, « ding » à l'arrêt puis petite fanfare do-mi-sol-do (src/wheel-sound.js, Web Audio, aucun fichier); bouton 🔊/🔇 dans la roue, même interrupteur que les sons de fête; rendu hors ligne vérifié (crête 0,30, pas de silence pendant la rotation). Non écoutés par un humain.
En attente : retour du parent (volume, tirage qui évite les activités déjà faites).

# Accueil de chaque fille en un seul écran, accès directs — 20 novembre 2026 (America/Toronto)

Branche claude/defi-3-secondes (même PR que le défi). Demande du parent : trop de menus et de sous-menus, accès difficiles à trouver (ex. Météormath 2, MaZone CEC, défi vitesse); une page d'accueil dédiée à chaque fille, en un clic; le panneau « Lis ce nombre à voix haute » de l'accueil ne sert à rien.
Livré : (a) page de chaque fille (childHome, src/child-hub.css) : un seul écran, sans défilement à 1180×820, avec « Mon parcours » et « Mon aventure du jour » en haut, puis trois blocs (Lire et écrire, Les maths, Écouter et découvrir) où chaque tuile ouvre directement l'activité, et un bloc « Mes jeux de l'école » (Météormath 2 pour les deux; Nougat pour Mely-Ann; MaZone CEC et Voca pour Liana; liens externes, nouvel onglet); « Tout le français » et « Tous les maths » gardent l'ancien menu complet. Mely-Ann et Liana ont chacune leur liste (1re / 3e année). (b) Accueil illustré : le panneau « Lis ce nombre » est remplacé par « Défi 3 secondes » avec un bouton par fille; la lecture d'un nombre avec la maîtresse (voix en direct) reste dans « Les maths » (« Lire un nombre avec la maîtresse »). (c) Les papillons de l'accueil ne passent plus sur les visages.
Preuves : essai Chromium qui clique chaque tuile des deux filles dans un navigateur neuf (27 et 29 accès, 0 problème, 0 erreur JS; Pop-it s'ouvre en fenêtre); le défi démarre depuis l'accueil pour la bonne fille; tests unitaires et suites navigateur (tests de navigation et de voix mis à jour pour la nouvelle architecture). Non essayé sur iPad réel ni en téléphone.
Limites : liens externes non ouverts ici (aucun accès réseau vers ces sites), seulement vérifiés comme adresses https; l'écran tient en une vue sur tablette paysage, mais défile sur téléphone.
En attente : retour du parent sur l'organisation et les images; déploiement Vercel (limite de 100 déploiements par jour).

# Défi 3 secondes (mots fréquents) — 20 novembre 2026 (America/Toronto)

Branche claude/defi-3-secondes. Demande du parent : prendre les mots de https://www.pedagonet.com/other/liste.htm et en faire un défi de lecture, 3 secondes par mot.
Source : la page ne contient que deux listes en images (Giasson, mots qui font 50 % des textes, p. 172; Nadon, mots utiles en 1re année, p. 137), lues et saisies à la main (src/word-challenge.js; les élisions seules j', l', qu'... sont exclues; 100+ mots Nadon, Giasson pour la plus grande).
Livré : tuile « Défi 3 secondes » (1re page du français des deux filles); tours de 10 mots; un mot, une barre de 3 s, « Je l'ai lu ! » à toucher; temps écoulé = le mot est dit par la voix de l'appareil et compté à revoir; mots ratés reviennent en premier, puis les moins réussis; 8 mots sur 10 = +5 étoiles (3 tours par jour au plus; un événement defi:jour:n dans l'historique du profil); Mely-Ann = liste Nadon, Liana = Nadon + Giasson. La lecture est dite à voix haute par l'enfant : l'app ne l'évalue pas (aucune reconnaissance vocale), un adulte peut écouter.
Preuves : 662 tests unitaires; essai Chromium pour les deux filles (tour complet, +5 étoiles dans le bon profil, 0 erreur JS); suites navigateur (voir PR). Non essayé sur iPad réel; voix de l'appareil non écoutée par un humain.
En attente : retour du parent (durée 3 s, nombre de mots par tour, étoiles); déploiement Vercel (limite de 100 déploiements par jour atteinte le 19 novembre).

# Code secret retiré, blocage Vercel — 19 novembre 2026 (America/Toronto)

Branche claude/retire-code-secret. Demande du parent : enlever le code d'accès (mot de passe) des filles. Les PR du code secret et du « code oublié » sont annulées (src/pin-gate.js, styles, tests et clics de test retirés). L'entrée dans le monde de chaque fille est de nouveau directe. Comme ces deux versions n'ont jamais été déployées, la version en ligne ne change pas.
Blocage exact : Vercel refuse les déploiements (« Resource is limited - try again in 1 day », api-deployments-free-per-day, plus de 100 par jour; projets educ-ecole et educ-iles-aventure). Dernière version réellement déployée connue : l'accueil animé (PR 136). Chaque push déclenche deux déploiements : regrouper les changements.
Dépôt : GitHub signalait encore private=false à la dernière vérification (updated_at 12:59 UTC).
Preuves : tests unitaires et suites navigateur (voir PR). Non essayé sur iPad réel.
Prochaine action : vérifier le déploiement après la levée de la limite; confirmer que le dépôt est privé avant d'y mettre le livre complet.

# Accueil plus vivant — 19 novembre 2026 (America/Toronto)

Branche claude/accueil-vivant. Demande du parent : l'accueil de https://educ-ecole.vercel.app/ doit être plus vivant et animé.
Livré : couche décorative CSS (.welcome-life, aucun clic) sur l'illustration : étoiles qui scintillent, deux papillons qui traversent, pétales qui tombent, lettres (a, é, ou, ch, on, m) qui s'envolent des livres, boutons « C'est parti » qui pulsent avec un reflet, quatre cartes d'activité qui respirent, reflet qui passe sur le titre. Coupée par la case « Animations douces » et par reduced-motion. Vidéo d'accueil existante inchangée.
Preuves : rendu local dans Chromium (28 éléments animés au lieu de 1, capture vérifiée); tests unitaires et 4 suites navigateur (voir PR). Je n'ai pas pu ouvrir le site en ligne ni le Chrome du parent (réseau refusé). Non essayé sur iPad réel.
En attente : retour du parent sur l'intensité; confirmation du déploiement Vercel.

# Livre complet : gestes, import privé et dépôt redevenu public — 19 novembre 2026 (America/Toronto)

Branche claude/livre-complet. Demande du parent : utiliser toutes les pages du livre (histoires, gestes, listes de mots) dans l'app, pour usage familial.
Livré (code seulement, aucun texte du livre dans le dépôt) : (a) src/book-gestures.js : lit un fichier de gestes (un son par entrée) et affiche le geste du livre dans la leçon du son (gestureFor); (b) import adulte « Ajouter histoires, mots ou gestes » : un fichier dont le nom contient « geste » est lu comme gestes; (c) pagination des histoires privées à 8 par page; (d) family-content et ops/server.mjs acceptent /family/gestes-livre.md si un jour le dépôt est privé.
Incident : à 12:59 UTC le dépôt Lianag2018/educ-ecole est redevenu public (api : private=false), sans action de ma part. Le dossier family/ de main contient déjà 21 histoires et 1303 mots du livre. Je n'ai rien ajouté de plus au dépôt : les 63 histoires, 64 gestes et 1303 mots complets restent hors dépôt et se chargent par l'import adulte sur chaque tablette. Les modifications de visibilité ne passent pas par mon accès (403).
Preuves : tests unitaires + 4 suites navigateur (voir PR); test Chromium de l'import adulte : 63 histoires, 64 gestes, 1303 mots chargés, 0 erreur JS. Non essayé sur iPad réel.
En attente : le parent remet le dépôt en privé (ou décide du retrait de family/ de main; l'historique garderait le texte); histoires manquantes dans le livre reçu : i, y, o, u, é, « En camping » 1 à 4 + qu, « Muet de peur ».
Prochaine action : après dépôt privé confirmé, seulement alors, placer les fichiers complets dans family/.

# Récompenses répétables, choix de la fille et sons de fête — 19 novembre 2026 (America/Toronto)

Branche claude/recompenses-repetables (cut de main après #133). Demandes du parent : (1) McDo (et toute récompense) doit pouvoir se reprendre plusieurs fois, et ce sont les filles qui décident leur récompense; (2) « pourquoi pas l'esprit festif » : sons de fête.
Livré : (a) Une récompense se remet autant de fois que la fille a assez d'étoiles (plus de « une seule fois par parcours »); le coffre affiche « Reçu ×N ✓ ». La fête se rejoue quand une récompense dépensée est regagnée (resetCelebrations). Pour la sœur : après une remise, pas de nouveau cadeau immédiat (giftBlock) tant que la gagnante n'a pas perdu puis regagné l'atteinte. (b) La fille décide : dans son coffre, chaque récompense gagnée est un bouton (« Touche la récompense que tu veux : c'est toi qui décides! »); un toucher la demande (vert, « Demandée ✓ »), un deuxième toucher annule. Le parent voit les demandes d'abord et confirme « Remis aux deux filles ✓ »; la demande disparaît à la remise; aucune étoile n'est retirée avant. (c) Sons de fête fabriqués par le navigateur (src/party-sound.js, Web Audio, aucun fichier audio, volume .5 avec compresseur) : cadeau qui tremble (tics + sifflement), pop et paillettes à l'éclat, fanfare de trompettes sur accord de do majeur (plus longue aux niveaux 2-3, timbales au niveau 3), booms et crépitements au rythme des feux d'artifice, ronronnement d'avion qui traverse de gauche à droite. Bouton 🔊/🔇 dans le coin de la fête, choix mémorisé dans l'appareil (atelier-mots-party-sound). Débloqué au premier toucher si le navigateur bloque l'audio.
Preuves : 657 tests unitaires + 4 suites navigateur OK (faux contexte audio : tout son démarre et s'arrête); son rendu hors ligne dans Chromium : aucun silence, aucune saturation (crête 0,59 au niveau 3), 17 s; vidéos de démonstration avec le son (muxé par ffmpeg) remises au parent. Capture du coffre : trois récompenses cliquables, une demandée. Non écouté par un humain, non essayé sur iPad réel (Safari peut demander un toucher avant le son).
En attente : retour du parent sur le son (trop fort/trop doux, fanfare à changer).

# Cadeau de la sœur et ouverture captivante — 19 novembre 2026 (America/Toronto)

Branche claude/cadeau-soeur (cut de main après #132). Demandes du parent : (1) seules les étoiles de la gagnante sont dépensées; elle offre un cadeau à sa sœur, qui voit l'ouverture animée avec le cadeau reçu; (2) adapter les vidéos et rendre l'ouverture plus captivante.
Livré : (a) Fête de la sœur : titre « 🎁 Un cadeau de Mely-Ann! 🎁 », banderole « Cadeau de Mely-Ann pour Liana! », message « Ta sœur Mely-Ann t'offre cette récompense. Dis-lui merci! », ligne « 🎁 Pour toi! » (plus de « 0 étoile »), voix « Surprise Liana! Ta sœur Mely-Ann t'offre un cadeau : … ». La gagnante entend aussi « Tu l'offres aussi à ta sœur! » et lit « Tu offres aussi cette récompense à Liana! ». (b) Ouverture en séquence (≈2,5 s avant le reste) : écran sombre, cadeau qui grossit et tremble avec un halo doré, flash blanc, révélation de la photo des filles (zoom + lumière), puis confettis, avion et banderole, feux d'artifice décalés, carte qui apparaît, compteur d'étoiles; la voix démarre au moment de l'éclat. Avec « reduced motion », l'ouverture est sautée et tout s'affiche directement.
Vidéos de démonstration (sans son, hors dépôt) : gagnante téléphone, cadeau de la sœur téléphone, gagnante tablette (17 s), enregistrées avec Playwright et converties avec ffmpeg, début coupé pour commencer sur le cadeau; remises au parent dans la conversation.
Preuves : 653 tests unitaires + 4 suites navigateur OK; captures de la séquence d'ouverture. Non essayé sur iPad réel.
En attente : fanfare sonore (aucun son de fête dans le dépôt); le parent n'a pas encore confirmé s'il veut McDo repris plusieurs fois.

# Récompenses partagées entre les deux filles — 19 novembre 2026 (America/Toronto)

Branche claude/recompenses-partagees (cut de main après #131). Demande du parent : chaque récompense obtenue par une fille est donnée aux deux filles; montrer la fête en vidéo.
Livré : (1) syncGifts : quand une fille atteint une récompense (en étoiles), sa sœur la reçoit en « cadeau » (p.rewards.gifts[id] = {from,icon,title,cost}); le cadeau compte comme atteint sans dépenser les étoiles de la sœur et disparaît si la fille qui l'avait gagné dépense ses étoiles autrement. (2) Fête : la banderole dit « Félicitations Mely-Ann et Liana! » et la carte « Cette récompense est pour vous deux! »; la sœur reçoit sa propre fête (« Mely-Ann a gagné cette récompense pour vous deux! ») sans choix, avec « Super! » et « Voir mon coffre ». (3) Espace parent : un seul bouton « Remis aux deux filles ✓ (−N ⭐) », confirmation avec le nom de la fille dont les étoiles sont retirées; la récompense est marquée remise pour les deux (giveReward, ownerOf), même si on clique depuis la fiche de la sœur. Le coffre de la sœur affiche « Cadeau de [prénom] ».
Règle : les étoiles sont retirées seulement à la fille qui a gagné la récompense, quand le parent confirme. Une récompense ne se remet qu'une fois par parcours (pour les deux). Si la liste de récompenses diffère d'une fille à l'autre, le cadeau reprend le titre, l'icône et le coût de la gagnante.
Preuves : 652 tests unitaires + 4 suites navigateur OK; vérifié dans Chromium : Mely-Ann gagne, puis Liana reçoit la fête cadeau (0 erreur JS). Vidéos de la fête (téléphone 540x1170 et tablette 1180x820, 15 s, sans son) enregistrées avec Playwright et converties avec ffmpeg, envoyées au parent hors dépôt (la photo des filles n'est jamais envoyée à un service externe). Non essayé sur iPad réel.
Hypothèse à confirmer par le parent : « donnée aux deux filles » = les deux reçoivent la même récompense, mais seules les étoiles de la gagnante sont dépensées.

# Fête : avion « Félicitations », feux d'artifice, choix d'une récompense plus petite, étoiles dépensées — 19 novembre 2026 (America/Toronto)

Branche claude/recompenses-depenser (cut de main après #130). Demandes du parent : (1) garder ses étoiles pour la meilleure récompense, mais pouvoir choisir une récompense de niveau inférieur; les points sont ajustés quand le parent confirme « Remis »; (2) voir les deux filles voler sous des feux d'artifice, avec un avion qui passe en tirant une banderole « Félicitations » et le prénom de la gagnante.
Livré : (a) Remettre une récompense retire ses étoiles du total (st.base += coût, st.spent cumulé); le bouton parent indique « (−N ⭐) » et demande confirmation. (b) La fête propose : prendre la récompense la plus haute, en choisir une plus petite déjà gagnée (chaque bouton affiche son coût), garder ses étoiles pour la suivante, ou « Plus tard ». Rien n'est retiré avant la confirmation du parent. (c) Avion SVG qui traverse l'écran en tirant la banderole « Félicitations [prénom]! » (prénom échappé), vrais feux d'artifice en CSS (3, 5 ou 8 éclats selon le niveau 1/2/3), photo des deux filles qui vole, confettis, compteur d'étoiles, voix « Félicitations [prénom]! ». (d) « Nouveau parcours » efface aussi fêtes, choix et total dépensé. Avec « reduced motion », l'avion et la banderole restent fixes en haut au centre.
Règle conservée : chaque récompense ne se remet qu'une fois par parcours. Les étoiles dépensées peuvent faire redescendre une récompense plus haute au statut « pas encore atteinte ».
Preuves : 648 tests unitaires + 4 suites navigateur OK; captures Chromium téléphone (390) et paysage (1180) à trois moments : avion qui traverse, feux, banderole. Non essayé sur iPad réel. Ces animations sont en CSS/SVG dans l'app : aucun service externe ni image envoyée dehors.
En attente : fanfare sonore (aucun son de fête dans le dépôt); photo différente par niveau; confirmation du parent sur la règle des étoiles dépensées.

# Fête selon le niveau + choix « je garde mes étoiles » — 19 novembre 2026 (America/Toronto)

Branche claude/fete-niveaux (cut de main après #129). Demande du parent : animer la photo qui vole avec une ambiance qui grandit selon les points obtenus, et demander à la fille si elle veut garder ses étoiles pour le prochain niveau.
Livré : (1) Photo qui vole en continu (dérive, balancement, légère rotation) + traînée d'étincelles. (2) Ambiance par niveau de récompense (rang dans la liste : niveaux 1, 2, 3) : plus de confettis, feux d'artifice dès le niveau 2, rayons dorés et lueur pulsante au niveau 3, titre « Super récompense! ». (3) Compteur d'étoiles qui monte de 0 au total gagné. (4) Choix de la fille : « 🎁 Je la veux maintenant » (va au coffre, marquée « Demandée ») ou « 💎 Je garde mes étoiles » (pour la récompense suivante, nommée avec les étoiles qui manquent). Les étoiles ne sont jamais dépensées; le choix est mémorisé (p.rewards.choice) et visible au coffre et dans l'espace parent (« la veut maintenant » / « garde ses étoiles pour la prochaine »). Le parent confirme toujours « Remis ». (5) Si plusieurs paliers sont franchis d'un coup, seule la plus haute est célébrée, une seule fois.
Interprétation à confirmer par le parent : « garder pour le prochain niveau » = ne pas demander cette récompense maintenant et viser la suivante; rien n'est retiré.
Preuves : 643 tests unitaires + 4 suites navigateur OK (learning relancée après un délai réseau sans rapport); vérifié dans Chromium : niveaux 1, 2, 3 (classes rp-t1/t2/t3), compteur, deux choix, 0 erreur JS. Non essayé sur iPad réel.
Pas fait : fanfare sonore; photo différente par niveau; « Repartir à 0 » ne réinitialise pas encore fêtes ni choix.

# Fête de la récompense — 19 novembre 2026 (America/Toronto)

Branche claude/fete-recompense (cut de main après #128). Demande du parent : quand l'enfant atteint une récompense, une grande ouverture « Récompense obtenue! » avec la photo des deux filles qui volent dans le ciel, animée.
Livré : src/rewards.js (pendingCelebration, markCelebrated, celebrationMarkup) + maybeCelebrate() dans src/app.js : dès qu'une étape du coffre est atteinte et pas encore remise, un plein écran s'ouvre une seule fois par récompense avec la photo icons/voyage-soeurs.webp (zoom doux animé, lueur, confettis qui tombent), l'icône et le nom de la récompense, la voix dit « Bravo [prénom]! Tu as gagné : … », boutons « Super! » et « ⭐ Voir mon coffre ». Respecte la préférence « réduire les animations ». Un parent seul confirme toujours « Remis » : la fête ne promet rien de plus que « Montre-le à un adulte ».
Mémorisation : p.rewards.celebrated[id] (par fille); « Repartir à 0 » ne la réinitialise pas encore.
Preuves : 639 tests unitaires + 4 suites navigateur OK; vérifié dans Chromium (390, 820 portrait, 1180 paysage) : s'ouvre, se ferme, ne revient pas après rechargement, 0 erreur JS. Non essayé sur iPad réel.
Pas encore fait : fanfare sonore (aucun fichier audio de fête dans le dépôt), fête au 100e/250e… avec photos différentes.

# Effacer réservé à l'adulte — 19 novembre 2026 (America/Toronto)

Branche claude/effacer-adulte (cut de main après #127). Question du parent : « c'est quoi Effacer de cet appareil? ».
Réponse : ce bouton retirait de la tablette les histoires du livre chargées dans l'app (le dépôt et le site ne changent pas).
Corrigé : les boutons « Ajouter des histoires ou des mots » et « Effacer de cet appareil » ne s'affichent plus que pour l'adulte (appui long sur « Adulte »); effacer réinitialise aussi le marqueur de chargement, donc les histoires reviennent au prochain démarrage (avant, elles ne revenaient pas).
Preuves : 636 tests unitaires + 4 suites navigateur OK (table-songs relancée après nettoyage d'un Chromium resté ouvert). Non essayé sur iPad réel.

# Sons étirés et laboratoire des sons — 19 novembre 2026 (America/Toronto)

Branche claude/sons-etires (cut de main après #126). Retour du parent : le son « ch » est trop court et sec, pas reconnaissable; il faut l'étirer sur environ 1 seconde (« chhhh ») et pouvoir changer / enregistrer les sons.
Livré : (1) src/sound-stretch.js : les sons continus (tout sauf p b t d k g) sont étirés à ~1 s en gardant l'attaque et la fin et en répétant le milieu avec fondu enchaîné (pas de changement de hauteur); mesuré dans Chromium : ch 0,99 s, s 0,99 s, a 1,0 s, ou 1,0 s; p reste court (0,47 s). (2) PhonemePlayer joue en Web Audio (repli sur l'ancien lecteur si absent). (3) Laboratoire des sons (Espace adulte > « Ouvrir le laboratoire »; src/sound-lab.js, src/sound-bank.js) : ▶ écouter, − / + durée par son (0,3 à 2 s, pas de 0,2 s), 🎙️ remplacer par sa propre voix (4 s max, silence rogné, volume normalisé), ↩ rétablir. Enregistrements dans IndexedDB de l'appareil, réglages dans localStorage : jamais envoyés ni ajoutés au dépôt.
Les fichiers d'origine (icons/phonemes) sont inchangés.
Preuves : 635 tests unitaires + 4 suites navigateur OK; enregistrement avec micro factice vérifié (sauvegarde, relecture, 1 s), 0 erreur JS. Non écouté par un humain, non essayé sur iPad / Safari réels (MediaRecorder Safari à confirmer).
En attente : le parent écoute les sons et indique lesquels corriger.

# Histoires et mots du livre dans l'app — 19 novembre 2026 (America/Toronto)

Branche claude/contenu-famille (cut de main après #125). Le parent a passé le dépôt en PRIVÉ (vérifié : gh api private=true) et demandé de tout mettre dans l'app.
Livré : dossier family/ (histoires-ecole.md : 21 histoires; mots-du-livre.md : 1303 mots classés par son), copié dans dist par le build et chargé automatiquement au démarrage (une fois par version, dans le localStorage de l'appareil : aucune action sur les tablettes). Vérifié dans Chromium : 21 histoires, 1303 mots, 0 erreur JS. La page « Mes histoires » est paginée (6 par page).
Serveur local : ops/server.mjs sert /family/histoires-ecole.md et /family/mots-du-livre.md seulement (liste blanche).
Point de vigilance : le dépôt est privé, mais le SITE Vercel (educ-ecole.vercel.app) n'a pas de mot de passe; les deux fichiers family/ y sont lisibles par quiconque connaît leur adresse exacte. Le parent en a été informé et a choisi de continuer. Pour fermer cet accès : protéger le déploiement dans Vercel (Settings > Deployment Protection) ou retirer family/ et revenir à l'import par fichier.
Preuves : 631 tests unitaires + 4 suites navigateur OK. Non essayé sur iPad réel.
Non couvert : histoires dont le texte n'a pas été fourni (a, i, o, u, y, b, d, f, g, s, t…); mots h, x, w du livre sans leçon correspondante.

# 25 mystères d'orthographe — 19 novembre 2026 (America/Toronto)

Branche claude/plus-de-mysteres (cut de main après #124). Retour du parent : seulement 9 mystères dans « Pourquoi ça s'écrit comme ça? », pas assez d'aide.
Livré : 16 nouveaux mystères (tion, ph, ill/il, ch/k, oi, o-au-eau, an-en, in-ain-ein-im, un-um, ien, eu-œu, gn, k-c-qu, x, y, jumeaux), chacun avec 3 astuces, des mots décortiqués en syllabes et 3 activités (total 25). Le hub est paginé (6 par page, 5 pages) pour tenir sans défiler. Tous apparaissent dans le parcours de Liana.
Voix : les 16 nouveaux textes sont lus par la voix de l'appareil (hors catalogue premium : 2298 / 2300 clips inchangé, coût de génération inchangé).
Preuves : 630 tests unitaires + 4 suites navigateur OK; capture rendu téléphone. Non essayé sur iPad réel.
Non fait : mystères pour Mely-Ann dans son parcours (elle y a seulement b d p q), lettres h muet/ç/s-z en mystères propres (couverts dans d'autres).

# Accueil : image complète et accès aux histoires — 19 novembre 2026 (America/Toronto)

Branche claude/accueil-image-histoires (cut de main après #123). Retour du parent (captures sur téléphone) : image incomplète sur l'accueil des deux filles et impossible de voir où sont les histoires.
Cause de l'image : en mode enfant, la photo de « Mon aventure du jour » était limitée à 50 % de la largeur et le bouton « Jouer ! » tombait sous la carte, caché. Corrigé : la photo remplit toute la carte et « Jouer ! » est posé dessus en bas (téléphone 390 px et iPad 820 px vérifiés par capture).
Histoires : nouveau grand bouton « 📚 Mes histoires » sur l'accueil des deux filles, sous « Mon parcours ». Il ouvre la page des histoires de l'école et offre aussi « Histoires des sons » et « Lire de petites histoires ». Tout tient sur un seul écran de téléphone sans défiler.
Preuves : 630 tests unitaires + 4 suites navigateur OK. Non essayé sur un vrai iPad / Safari.
Non corrigé / à regarder : le bandeau ovale du haut (étoiles · Adulte) paraît déformé sur certaines captures.

# Import privé des mots du livre — 19 novembre 2026 (America/Toronto)

Branche claude/import-mots-livre (cut de main après #122). Demande du parent : dépôt privé et tout dans l'app.
Blocage exact : changer la visibilité du dépôt est refusé à la session (HTTP 403 « Repository settings writes are not permitted through this proxy », vérifié avec gh repo edit). Le dépôt reste PUBLIC; je ne contourne pas ce contrôle. Action du parent : GitHub > Settings > Danger Zone > Change repository visibility > Make private.
Livré : le même bouton « Ajouter des histoires ou des mots » (Français > Les histoires de l'école) accepte maintenant aussi le fichier de mots du livre (« ## graphie | id-du-son »); les mots s'ajoutent aux mots de chaque son (syllabes calculées) et alimentent « Écrire des mots du son » (10 mots par tour, qui avance). Fichiers privés remis au parent hors dépôt : histoires-ecole.md (21 histoires), mots-du-livre.md (1303 mots, annexe pages 116 à 127, 33 sons; h, x et w du livre sans leçon correspondante).
Après passage en privé : copier ces deux fichiers dans family/ pour qu'ils se chargent seuls au démarrage (déjà prévu, src/family-content.js).
Preuves : 630 tests unitaires + 4 suites navigateur OK. Pas d'appareil réel.

# Le prof des sons et contenu de famille — 19 novembre 2026 (America/Toronto)

Branche claude/prof-des-sons (cut de main après #121). Demande du parent : dépôt privé, tout fonctionnel sur les tablettes, un « prof » qui donne des trucs et conseils.
Livré : src/coach.js — à chaque erreur d'écriture, le prof donne le conseil de la règle en cause (accents, jumeaux, m devant b/p, cédille, ph, gu, tion, ill, eau, œu, oi, ch, h muet, x, é final, è, c et g doux, s entre voyelles) puis la méthode des syllabes (« bi-bli-o-thè-que »), affiché et dit après le mot. Intégré à la dictée magique.
Prêt pour le contenu de famille : le dossier optionnel family/ (copié dans dist s'il existe) peut contenir histoires-ecole.md et mots-du-livre.md (« ## graphie | id-du-son » puis les mots); l'app les charge une fois par version dans l'appareil (src/family-content.js, src/book-words.js); les mots du livre s'ajoutent aux mots de chaque son (syllabes calculées).
BLOCAGE EXACT : la session ne peut pas changer la visibilité du dépôt (GitHub : « Repository settings writes are not permitted through this proxy »). Le dépôt Lianag2018/educ-ecole est donc toujours PUBLIC. Le dossier family/ ne doit pas être ajouté tant que le parent n'a pas passé le dépôt en privé (GitHub > Settings > Danger Zone > Change visibility). Prochaine action : après passage en privé, ajouter family/histoires-ecole.md (21 histoires déjà préparées) et family/mots-du-livre.md (annexe pages 116 à 127 à recopier).
Preuves : 630 tests unitaires + 4 suites navigateur OK. Pas d'appareil réel.

# Méthode des syllabes dans la dictée — 19 novembre 2026 (America/Toronto)

Branche claude/methode-syllabes (cut de main après #120). Demande du parent : pour les longs mots (ex. bibliothèque), apprendre à découper en syllabes pour pouvoir l'écrire.
Livré : src/syllables.js (découpage à l'écrit : « bi-bli-o-thè-que »; d'abord le découpage connu des mots des leçons, sinon règles : voyelles composées et nasales, consonne seule avant la voyelle, deux consonnes séparées sauf bl/br/cl/cr/dr/fl/fr/gl/gr/pl/pr/tr/vr, ch/ph/th/gn/qu comme une lettre, e muet final rattaché).
La dictée magique ajoute le temps « Découpons en syllabes » : l'app dit chaque syllabe en l'allumant, puis l'enfant touche chaque syllabe dans l'ordre en la disant; l'épellation regroupe les lettres par syllabe (sans couper une syllabe en fin de ligne); la consigne d'écriture donne le nombre de syllabes; le mot s'affiche en syllabes colorées.
Limite : découpage par règles, des exceptions peuvent exister (ex. nua-ge / nu-a-ge); les mots des leçons ont un découpage écrit à la main.
Preuves : 624 tests unitaires + 4 suites navigateur OK; parcours bibliothèque (5 syllabes) vérifié dans Chromium, 0 erreur JS. Non essayé sur iPad / Apple Pencil réels.

# Écrire les mots : lire, relire, épeler, magie, écrire — 19 novembre 2026 (America/Toronto)

Branche claude/ecrire-les-mots (cut de main après #119). Demande du parent : tous les mots en jeu d'écriture; je lis le mot, elle le relit, elle l'épelle, il disparaît par magie, elle l'écrit avec l'Apple Pencil.
Livré : la dictée magique suit maintenant 5 temps par mot : (1) l'app lit le mot, (2) l'enfant le relit à voix haute (bouton « Je l'ai lu », premier essai seulement), (3) l'app épelle (lettres allumées), (4) l'enfant épelle en touchant chaque lettre dans l'ordre en entendant son nom (mauvaise lettre : secousse, aide après 2 erreurs), (5) le mot disparaît par magie, (6) elle l'écrit (champ Scribble de l'Apple Pencil ou clavier), aide en rouge et 3 essais au besoin.
Nouveau bouton « ✍️ Écrire tous les mots du son » dans chaque leçon (tous les mots du son, 8 à 15), avec retour à l'histoire. Les dictées du parcours piochent maintenant d'abord dans les mots des sons déjà appris.
Preuves : 622 tests unitaires + 4 suites navigateur OK; parcours complet vérifié dans Chromium (lire, épeler, écrire, bravo pour 2 mots, aucune erreur JS). Non essayé sur iPad / Apple Pencil réels.
Note de confidentialité : le dépôt GitHub est PUBLIC (le parent pensait qu'il était privé); aucun texte du livre n'y est. À décider : passer le dépôt en privé.

# Histoires de l'école privées — 19 novembre 2026 (America/Toronto)

Branche claude/histoires-ecole-privees (cut de main après #118). Demande du parent : les mêmes histoires que le livre de l'école, pour usage personnel.
Livré : tuile « Les histoires de l'école » (Français, page 3). Le parent charge un fichier texte (## graphie — Titre, un paragraphe par page, *mot* = mot du son); les histoires sont gardées SEULEMENT dans le localStorage de l'appareil (clé atelier-mots-private-stories-v1), jamais dans le dépôt, le site ou la sauvegarde. Elles se jouent comme les autres histoires (touche les mots, lecture à voix haute), sans leçon ni activité. Gros paragraphes découpés en pages courtes.
Décision : le dépôt GitHub est public; le texte du livre n'y entre pas. Un fichier de 21 histoires (pages vues par l'équipe) a été préparé hors dépôt et remis au parent.
Preuves : 621 tests unitaires + 4 suites navigateur OK; capture rendu téléphone. Pas d'appareil réel (chargement du fichier non essayé sur iPad).
En attente : les autres histoires (a, i, o, u, y, b, c, d, f…) dont les pages n'ont pas été fournies; retour du parent.

# Listes de mots élargies — 19 novembre 2026 (America/Toronto)

Branche claude/plus-de-mots (cut de main après #117). Demande du parent : « tous ces mots » (listes du livre).
Livré : 391 mots courants découpés en syllabes (de 8 à 15 par son, 36 sons), affichés 6 par page dans la leçon avec le bouton « Autres mots ». Les mots sont choisis par nous (mots courants, y compris plusieurs présents dans le livre); les listes complètes de l'annexe du livre ne sont pas recopiées dans le dépôt public.
Limite connue : ce n'est pas la liste intégrale du livre; la copier mot à mot appartient à un stockage privé de la famille (décision du parent à confirmer).
Preuves : 618 tests unitaires + 4 suites navigateur OK. Pas d'appareil réel.

# Mon carnet de trucs — 19 novembre 2026 (America/Toronto)

Branche claude/carnet-de-trucs (cut de main après #116). Demande du parent : un système éducatif qui explique aux deux filles qu'on leur donne des trucs à découvrir, en s'amusant.
Livré : « Mon carnet de trucs » (tuile dans Français, page 3, pour les deux filles). Chaque histoire de son terminée donne le truc du son (geste + bruit); chaque mystère d'orthographe terminé donne ses 3 astuces.
Les trucs non découverts restent cachés (🔒 « Truc secret »); toucher un truc le lit à voix haute; 4 par page, compteur « x / 39 » (Mely-Ann) ou plus pour Liana. La page « Bravo » annonce le nouveau truc.
Preuves : 617 tests unitaires + 4 suites navigateur OK; capture de rendu téléphone. Pas d'appareil réel.
En attente : jeux « Syllabe secrète », « Disparition », « Cachottier »; retour du parent.

# Leçon en 5 temps et jeu des amoureux — 19 novembre 2026 (America/Toronto)

Branche claude/systeme-lecon-jeux (cut de main après #115). Demande du parent : un vrai système d'éducation sous forme de jeu, en se servant des premières pages du livre (démarche, gestes, difficultés, jeux).
Livré : chaque histoire de son enchaîne maintenant (1) l'histoire, (2) le GESTE + bruit du son (36 gestes reformulés, bouton « Je l'ai fait! »), (3) quatre MOTS à lire syllabe par syllabe avec un conseil de lecture
(« si le mot ne sonne pas comme un mot connu… », frapper les syllabes, les jumeaux…), (4) l'activité du son, (5) la dictée magique. L'étape du parcours se termine après les pages geste et mots.
Nouveau jeu « Les amoureux » (consonne + voyelle = syllabe, puis trouver le mot qui la contient), inséré après chaque dictée dans « Mon parcours » (49 étapes pour Mely-Ann). Textes en voix de l'appareil (hors catalogue : 2298 clips inchangé).
Source : démarche des pages 11 à 29 du livre de l'école, reformulée; aucun texte du livre dans le dépôt.
Preuves : 615 tests unitaires + 4 suites navigateur OK; captures du rendu téléphone des pages geste et mots. Pas d'appareil réel.
En attente : jeux « Syllabe secrète », « Disparition », « Cachottier » (à deux ou avec un parent), listes de mots par graphie plus riches, retour du parent sur les gestes.

# Parcours dans l’ordre du livre de l’école — 19 novembre 2026 (America/Toronto)

Branche claude/parcours-ordre-du-livre (cut de main après #114), PR à ouvrir, non fusionnée. Demande du parent : adapter l’app à l’ordre du livre de l’école.
Livré : « Mon parcours » de Mely-Ann suit l’ordre de présentation du livre (é, è, puis s j f ch r z v m l n, puis on ou t eu p an d k b w g in un,
puis gn y oe a-back oopen ui; les voyelles simples a e i o u en révision à la fin). Les 36 sons y figurent une fois. Liana garde son mélange
mystères/histoires, mais les histoires restantes suivent ce même ordre. Contenu du livre : jamais copié dans le dépôt public (privé à la famille).
Preuves : 611 tests unitaires OK (journey.test.mjs adapté). Pas d’appareil réel.
Ajouté aussi : 4 nouveaux mystères d'orthographe originaux (b d p q; le son é à la fin : é/er/ez/ai; m devant b et p; lettres spectatrices : eau, œu, h muet, e muet),
chacun avec 3 astuces et 3 activités; Mely-Ann reçoit « b d p q » après l'histoire du b, Liana tous les quatre dans son parcours (43 étapes pour Mely-Ann).
Catalogue de narration : 2298 clips / ~135 600 caractères (limite 2300 / 150 000). 611 tests unitaires + 4 suites navigateur OK.
En attente : gestes par son, mystères tion/ill/s-z, retour du parent; plus de clips exigerait de relever la limite de coût.

