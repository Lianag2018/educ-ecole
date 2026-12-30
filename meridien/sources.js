// Sources consultées pour chaque lieu (pages trouvées lors des recherches web). À vérifier par un adulte :
// ce sont des ouvrages de référence, des sites officiels et de la presse, pas des documents d'archives.
const S = (titre, url) => ({ titre, url });
const EC = (t, p) => S("Encyclopédie canadienne : " + t, "https://thecanadianencyclopedia.ca/" + p);
const PC = (t, u) => S("Parcs Canada : " + t, u);
export const sources = {
  notrepays: [
    EC("Jacques Cartier", "article/jacques-cartier"),
    PC("le premier voyage de Cartier (1534)", "https://parks.canada.ca/lhn-nhs/qc/cartierbrebeuf/culture/histoire-history/evenement-event/cartier/a"),
    S("Dictionnaire biographique du Canada", "https://www.biographi.ca/en/bio/107"),
    S("Hérodote : 3 juillet 1608, fondation de Québec", "https://www.herodote.net/3_juillet_1608-evenement-16080703.php"),
    EC("filles du roi", "en/article/filles-du-roi"),
    EC("Grande Paix de Montréal (1701)", "fr/article/grande-paix-de-montreal-1701"),
    S("Pointe-à-Callière : la Grande Paix de Montréal", "https://pacmusee.qc.ca/en/stories-of-montreal/article/the-great-peace-of-montreal/"),
    EC("la déportation des Acadiens", "fr/article/la-deportation-des-acadiens"),
    S("Hérodote : le Grand Dérangement (28 juillet 1755)", "https://www.herodote.net/28_juillet_1755-evenement-17550728.php"),
    EC("bataille des plaines d’Abraham", "fr/article/bataille-des-plaines-dabraham"),
    EC("rébellion du Bas-Canada", "fr/article/rebellion-du-bas-canada"),
    S("Ville de Montréal (MEM) : Expo 67", "https://ville.montreal.qc.ca/memoiresdesmontrealais/expo-67-denis-taillefer-denis-au-pays-des-iles-enchantees"),
    PC("L’Anse aux Meadows", "https://parks.canada.ca/lhn-nhs/nl/meadows/culture"),
  ],
  wendake: [
    EC("Hurons-Wendat de Wendake", "en/article/hurons-wendat-of-wendake"),
    PC("la dispersion des Hurons-Wendat de la Huronie", "https://pc.gc.ca/apps/dfhd/page_nhs_eng.aspx?id=1798"),
  ],
  noronha: [
    S("EBSCO : archipel de Fernando de Noronha", "https://www.ebsco.com/research-starters/zoology/fernando-de-noronha-archipelago"),
    S("New World Encyclopedia : Fernando de Noronha", "https://www.newworldencyclopedia.org/entry/Fernando_de_Noronha"),
    S("Wikipédia : Fernando de Noronha", "https://en.wikipedia.org/wiki/Fernando_de_Noronha"),
  ],
  quebec: [
    S("UNESCO : arrondissement historique du Vieux-Québec", "https://whc.unesco.org/en/list/300/"),
    PC("l’arrondissement historique du Vieux-Québec", "https://parcs.canada.ca/culture/spm-whs/sites-canada/sec02i"),
    S("Ville de Québec : Vieux-Québec, patrimoine mondial", "https://www.ville.quebec.qc.ca/apropos/portrait/distinctions/vieux-quebec-patrimoine-mondial.aspx"),
    S("Hérodote : 3 juillet 1608", "https://www.herodote.net/3_juillet_1608-evenement-16080703.php"),
    PC("les fortifications de Québec, une ville forte", "https://pc.gc.ca/lhn-nhs/qc/fortifications/culture/histoire-history/fortificationsqc/forte-strong"),
    PC("les raisons d’un système de défense", "https://www.pc.gc.ca/en/lhn-nhs/qc/fortifications/culture/histoire-history/fortificationsqc/systeme-system"),
    S("Ville de Québec : les fortifications", "https://www.ville.quebec.qc.ca/en/citoyens/patrimoine/quartiers/vieux_quebec/interet/fortifications_de_quebec.aspx"),
    PC("lieu historique national des Fortifications-de-Québec", "https://parks.canada.ca/culture/designation/lieu-site/fortifications"),
    S("Québec-Cité : la porte Saint-Jean", "https://www.quebec-cite.com/en/what-to-do-quebec-city/porte-saint-jean"),
    PC("la Citadelle de Québec", "https://pc.gc.ca/apps/dfhd/page_fhbro_eng.aspx?id=4628"),
    EC("la Citadelle de Québec", "en/article/quebec-citadel-national-historic-site-of-canada"),
    S("Ville de Québec : la Citadelle", "https://www.ville.quebec.qc.ca/en/citoyens/patrimoine/quartiers/vieux_quebec/interet/citadelle_de_quebec.aspx"),
  ],
  gaspe: [
    PC("le premier voyage de Cartier (1534)", "https://parks.canada.ca/lhn-nhs/qc/cartierbrebeuf/culture/histoire-history/evenement-event/cartier/a"),
    S("Musée de l’histoire : Nouvelle-France", "https://www.historymuseum.ca/virtual-museum-of-new-france/?p=2359"),
    EC("Jacques Cartier", "article/jacques-cartier"),
  ],
  tadoussac: [
    EC("Tadoussac", "en/article/tadoussac"),
    S("Dictionnaire biographique du Canada : Pierre de Chauvin", "https://www.biographi.ca/en/bio/125"),
  ],
  grosseile: [
    PC("1847, l’année tragique à Grosse-Île", "https://parcs.canada.ca/lhn-nhs/qc/grosseile/culture/histoire-history/1847"),
    EC("les orphelins de la famine irlandaise", "en/article/irish-famine-orphans-in-canada"),
  ],
  meadows: [
    PC("L’Anse aux Meadows", "https://parks.canada.ca/lhn-nhs/nl/meadows/culture"),
    EC("L’Anse aux Meadows", "en/article/lanse-aux-meadows"),
  ],
  liberte: [
    S("National Park Service : faits sur la statue de la Liberté", "https://www.nps.gov/stli/learn/statue-of-liberty-facts.htm"),
    S("National Park Service : Emma Lazarus", "https://www.nps.gov/stli/learn/historyculture/emma-lazarus.htm"),
  ],
  eiffel: [
    S("Tour Eiffel : l’Exposition universelle de 1889", "https://www.toureiffel.paris/en/the-monument/universal-exhibition"),
    S("Tour Eiffel : les artistes qui ont protesté", "https://www.toureiffel.paris/en/news/130-years/artists-who-protested-eiffel-tower"),
  ],
  colisee: [
    S("World History Encyclopedia : le Colisée", "https://www.worldhistory.org/trans/fr/1-10001/colisee/"),
    S("Wikipédia : les jeux inauguraux du Colisée", "https://en.wikipedia.org/wiki/Inaugural_games_of_the_Colosseum"),
  ],
  muraille: [
    S("Smithsonian : mortier de riz gluant et autres faits", "https://www.smithsonianmag.com/history/sticky-rice-mortar-view-space-and-more-fun-facts-about-chinas-great-wall-180962197/"),
    S("CBC : la Grande Muraille plus longue que prévu (2012)", "https://www.cbc.ca/news/world/great-wall-of-china-even-longer-than-previously-thought-1.1263111"),
  ],
  petra: [
    S("National Geographic : Pétra", "https://www.nationalgeographic.com/history/history-magazine/article/petra"),
    S("ASCE : le système d’eau de Pétra", "https://www.asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/petra"),
  ],
  christ: [
    S("Mental Floss : 11 faits sur le Christ Rédempteur", "https://www.mentalfloss.com/article/84546/11-facts-about-rios-christ-redeemer-statue"),
    S("The Collector : la construction du Christ Rédempteur", "https://www.thecollector.com/how-was-christ-the-redeemer-built/"),
  ],
  machu: [
    S("History : Machu Picchu", "https://www.history.com/topics/south-america/machu-picchu"),
    S("World History Encyclopedia : Machu Picchu", "https://www.worldhistory.org/Machu_Picchu/"),
  ],
  chichen: [
    S("The Collector : El Castillo et le serpent d’ombre", "https://www.thecollector.com/inside-el-castillo-chichen-itza-pyramid-shadow-serpent/"),
    S("Popular Archaeology : les ombres de Chichén Itzá", "https://popular-archaeology.com/article/chichen-itzas-shadows/"),
  ],
  taj: [
    S("Mental Floss : 15 faits sur le Taj Mahal", "https://www.mentalfloss.com/culture/architecture/15-facts-you-might-not-know-about-taj-mahal"),
    S("Wikipédia : le Taj Mahal noir (légende)", "https://en.wikipedia.org/wiki/Black_Taj_Mahal"),
  ],
  gizeh: [
    S("History : les plus vieux papyrus et la Grande Pyramide", "https://www.history.com/articles/egypts-oldest-papyri-detail-great-pyramid-construction"),
    S("National Geographic : les papyrus de la mer Rouge", "https://www.nationalgeographic.com/premium/article/red-sea-scrolls-pyramids-egypt"),
  ],
  acropole: [
    S("History : l’Acropole et le Parthénon", "https://www.history.com/articles/parthenon-acropolis-ancient-greece-engineering"),
    S("PBS Nova : secrets du Parthénon", "https://www.pbs.org/wgbh/nova/parthenon/time-nf.html"),
  ],
  mexique: [
    S("Live Science : Tenochtitlan", "https://www.livescience.com/34660-tenochtitlan.html"),
    S("UNESCO : Día de Muertos", "https://ich.unesco.org/en/RL/dia-de-muertos-00054"),
  ],
  cuba: [
    S("Wikipédia : campagne d’alphabétisation cubaine", "https://en.wikipedia.org/wiki/Cuban_Literacy_Campaign"),
    S("JSTOR Daily : la campagne d’alphabétisation", "https://daily.jstor.org/rosa-hernandez-acosta-on-the-cuban-literacy-campaign"),
  ],
  dominicaine: [
    S("Wikipédia : Alcázar de Colón", "https://en.wikipedia.org/wiki/Alcazar_de_Colon"),
    S("Ministère des Affaires étrangères dominicain : la ville coloniale", "https://mirex.gob.do/wp-content/uploads/2024/01/Un-Paseo-por-la-Ciudad-Colonial.pdf"),
  ],
  haiti: [
    S("BnF : la dette de l’indépendance d’Haïti", "https://heritage.bnf.fr/france-ameriques/en/haitis-independence-debt-slave-unit-account-1794-1922"),
    S("Hérodote : 1er janvier 1804", "https://www.herodote.net/histoire/evenement.php?jour=18040101"),
  ],
  navagio: [
    S("Wikipédia : plage de Navagio", "https://en.wikipedia.org/wiki/Navagio_Beach"),
    S("Greek Reporter : la plage rouverte en 2019", "https://greekreporter.com/2019/04/15/greeces-iconic-navagio-beach-on-zakynthos-reopens-to-visitors/"),
  ],
  niagara: [
    S("History : les chutes Niagara", "https://www.history.com/topics/niagara-falls"),
    S("Live Science : 1848, les chutes à sec", "https://www.livescience.com/28316-anniversary-of-niagara-falls-running-dry.html"),
  ],
  angkor: [
    S("World History Encyclopedia : Angkor Wat", "https://www.worldhistory.org/Angkor_Wat/"),
    S("History : Angkor Wat", "https://www.history.com/articles/angkor-wat"),
  ],
  venise: [
    S("The Local : 16 faits sur Venise", "https://www.thelocal.it/20210325/16-surprising-facts-about-venice-to-mark-16-centuries-of-the-lagoon-city"),
  ],
  galapagos: [
    S("UNESCO : îles Galápagos", "https://whc.unesco.org/en/list/1/"),
    S("Mental Floss : 11 faits sur les Galápagos", "https://www.mentalfloss.com/article/84985/11-naturally-selected-facts-about-galapagos-islands"),
  ],
  uluru: [
    S("Parks Australia : la fermeture de l’ascension", "https://parksaustralia.gov.au/uluru/discover/culture/uluru-climb"),
    S("Musée national d’Australie : la restitution d’Uluru", "https://www.nma.gov.au/defining-moments/resources/uluru-handback-anangu"),
  ],
  everest: [
    S("Alan Arnette : la nouvelle hauteur de l’Everest", "https://www.alanarnette.com/2020/12/08/new-height-for-everest/"),
    S("Dawn : le Népal et la Chine révisent la hauteur", "https://dawn.com/news/1594790/earths-highest-point-gets-higher-as-china-nepal-revise-everest-height"),
  ],
  arctique: [
    S("Smithsonian : les épaves de Franklin, là où les Inuit les situaient", "https://www.smithsonianmag.com/history/the-shipwrecks-from-john-franklins-doomed-arctic-expedition-were-exactly-where-the-inuit-said-they-would-be-180986627/"),
    PC("le savoir traditionnel inuit", "https://www.parks.canada.ca/lhn-nhs/nu/epaveswrecks/culture/inuit/qaujimajatuqangit"),
  ],
  grandcanyon: [
    S("National Park Service : les explorateurs du Grand Canyon", "https://www.nps.gov/grca/learn/historyculture/explorers.htm"),
  ],
  fuji: [
    S("Smithsonian : dernière éruption du Fuji", "https://www.smithsonianmag.com/smart-news/its-been-more-than-300-years-since-japans-breathtaking-mount-fuji-last-erupted-180985613/"),
    S("Nippon.com : les éruptions historiques du Fuji", "https://www.nippon.com/fr/japan-data/h00420/"),
  ],
  borabora: [
    S("Wikipédia : royaume de Bora Bora", "https://en.wikipedia.org/wiki/Kingdom_of_Bora_Bora"),
    S("EBSCO : Bora Bora", "https://www.ebsco.com/research-starters/sports-and-leisure/bora-bora-island-french-polynesia"),
  ],
  maldives: [
    S("Wikipédia : Maldives", "https://en.wikipedia.org/wiki/Maldives"),
    S("CIA World Factbook : Maldives", "https://www.cia.gov/the-world-factbook/about/archives/2022/countries/maldives"),
  ],
  madeleine: [
    S("Tourisme Îles de la Madeleine : histoire", "https://tourismeilesdelamadeleine.com/en/discover-the-islands/unique-features-of-the-region/history"),
    EC("Îles de la Madeleine", "en/article/iles-de-la-madeleine"),
  ],
  gracebay: [
    S("Visit Turks and Caicos : histoire", "https://www.visittci.com/nature-and-history/history"),
    S("Frommer’s : histoire des Îles Turques-et-Caïques", "https://www.frommers.com/destinations/turks-and-caicos/in-depth/history/"),
  ],
  seychelles: [
    S("Wikipédia : domaine de L’Union", "https://en.wikipedia.org/wiki/L%27Union_Estate"),
    S("Lonely Planet : L’Union Estate", "https://www.lonelyplanet.com/points-of-interest/lunion-estate-copra-factory/482886"),
  ],
  whitehaven: [
    S("Wikipédia : Whitehaven Beach", "https://en.wikipedia.org/wiki/Whitehaven_Beach"),
    S("Tourism Whitsundays : Whitehaven Beach", "https://www.tourismwhitsundays.com.au/blog/whitehaven-beach-visitor-guide"),
  ],
  serengeti: [
    S("National Geographic : la grande migration des gnous", "https://www.nationalgeographic.com/animals/article/wildebeest-great-migration-africa-serengeti"),
  ],
  amazonie: [
    S("Wikipédia : forêt amazonienne", "https://en.wikipedia.org/wiki/Amazonia"),
  ],
};
