// Carte du temps : où vivaient les peuples algonquiens et iroquoiens du Québec, et comment cela a changé.
// Les zones sont APPROXIMATIVES (centre et rayon en km) : les nations se déplaçaient et partageaient des territoires.
export const FAMILLES = {
  algonquien: { nom: "Algonquiens", couleur: "232, 121, 58" },
  iroquoien: { nom: "Iroquoiens", couleur: "30, 170, 160" },
};
const Z = (n, f, lat, lon, r) => ({ n, f, lat, lon, r });
const P = (n, f, lat, lon) => ({ n, f, lat, lon });
const algo = [
  Z("Innus", "algonquien", 50.5, -66.0, 320), Z("Cris", "algonquien", 52.5, -77.0, 380),
  Z("Algonquins", "algonquien", 46.3, -76.8, 230), Z("Atikamekw", "algonquien", 47.8, -73.6, 170),
  Z("Mi’gmaq", "algonquien", 47.8, -65.0, 280), Z("Malécites", "algonquien", 46.3, -67.8, 150),
  Z("Abénakis", "algonquien", 44.3, -71.0, 260), Z("Anishinaabeg", "algonquien", 45.8, -82.0, 320),
];
const hauden = Z("Haudenosaunee", "iroquoien", 43.0, -76.2, 210);
export const periodes = [
  { id: "1500", label: "Vers 1500",
    texte: "Avant l’arrivée des Européens, deux grandes familles de peuples vivent ici. Les Algonquiens, comme les Algonquins, les Innus, les Cris et les Mi’gmaq, se déplacent selon les saisons pour chasser et pêcher. Les Iroquoiens, comme les Hurons-Wendat et les Haudenosaunee, vivent dans de grands villages de maisons longues et cultivent le maïs, les haricots et les courges. Les frontières ne sont pas des lignes : ce sont des zones où l’on chasse, voyage et échange.",
    zones: [...algo, Z("Iroquoiens du Saint-Laurent", "iroquoien", 46.1, -72.5, 150), Z("Hurons-Wendat (Huronie)", "iroquoien", 44.8, -80.0, 80), hauden],
    points: [] },
  { id: "1535", label: "1535 · Cartier",
    texte: "Jacques Cartier remonte le fleuve Saint-Laurent. À Stadaconé (Québec) et à Hochelaga (Montréal), il rencontre des Iroquoiens du Saint-Laurent, qui l’accueillent et l’aident à guérir de la maladie. À la fin du XVIe siècle, leurs villages ne sont plus sur le fleuve : on ne sait pas exactement ce qui leur est arrivé.",
    zones: [...algo, Z("Iroquoiens du Saint-Laurent", "iroquoien", 46.1, -72.5, 150), Z("Hurons-Wendat (Huronie)", "iroquoien", 44.8, -80.0, 80), hauden],
    points: [P("Stadaconé", "iroquoien", 46.8139, -71.2043), P("Hochelaga", "iroquoien", 45.504, -73.587)] },
  { id: "1608", label: "1608 · Champlain",
    texte: "Quand Champlain fonde Québec, il n’y a plus de villages iroquoiens sur le fleuve. Il s’allie avec des nations algonquiennes, comme les Innus et les Algonquins, et avec les Wendat. Le commerce des fourrures, à Tadoussac et à Québec, commence à changer la vie de tout le monde.",
    zones: [...algo, Z("Hurons-Wendat (Huronie)", "iroquoien", 44.8, -80.0, 80), hauden],
    points: [P("Québec", "iroquoien", 46.8139, -71.2043), P("Tadoussac", "algonquien", 48.15, -69.72), P("Sainte-Marie (Huronie)", "iroquoien", 44.7425, -79.8669)] },
  { id: "1650", label: "Vers 1650 · Les guerres",
    texte: "Des maladies venues d’Europe et des guerres liées au commerce des fourrures frappent très durement les nations. En 1649, la Huronie est détruite : beaucoup de Hurons-Wendat doivent partir, et certains s’installent plus tard près de Québec, à Wendake. Les Haudenosaunee étendent leur influence vers l’ouest.",
    zones: [...algo, Z("Haudenosaunee", "iroquoien", 43.0, -77.0, 290)],
    points: [P("Wendake (Lorette)", "iroquoien", 46.8578, -71.3592)] },
  { id: "1701", label: "1701 · La Grande Paix",
    texte: "En 1701, à Montréal, une quarantaine de nations signent la Grande Paix avec les Français. Des communautés s’installent le long du Saint-Laurent : Kahnawake chez les Mohawks, Odanak chez les Abénakis, Wendake chez les Hurons-Wendat. Ces communautés existent encore aujourd’hui.",
    zones: [...algo, hauden],
    points: [P("Wendake", "iroquoien", 46.8578, -71.3592), P("Kahnawake", "iroquoien", 45.3989, -73.6783), P("Odanak", "algonquien", 46.0667, -72.8167), P("Montréal", "iroquoien", 45.5017, -73.5673)] },
  { id: "aujourdhui", label: "Aujourd’hui",
    texte: "Il y a onze nations autochtones au Québec. Les Algonquiens (en orange) et les Iroquoiens (en turquoise) sont toujours là, dans des communautés et sur de grands territoires qu’ils connaissent très bien. Wendake, Kahnawake, Kanesatake et Akwesasne sont des communautés iroquoiennes; Kitigan Zibi, Mashteuiatsh, Odanak et bien d’autres sont algonquiennes.",
    zones: algo.map((z) => ({ ...z, faible: true })).concat([{ ...hauden, faible: true }]),
    points: [
      P("Wendake", "iroquoien", 46.8578, -71.3592), P("Kahnawake", "iroquoien", 45.3989, -73.6783), P("Kanesatake", "iroquoien", 45.4686, -74.0817), P("Akwesasne", "iroquoien", 45.0167, -74.6667),
      P("Kitigan Zibi", "algonquien", 46.2736, -75.9803), P("Mashteuiatsh", "algonquien", 48.5775, -72.2392), P("Manawan", "algonquien", 47.17, -74.37),
      P("Uashat", "algonquien", 50.2, -66.4), P("Listuguj", "algonquien", 48.0, -66.75), P("Odanak", "algonquien", 46.0667, -72.8167), P("Chisasibi", "algonquien", 53.79, -78.9),
    ] },
];
// Texte lu à voix haute pour une époque de la carte du temps.
export const texteEpoque = (p) => `${p.label.replace(" · ", " : ")}. ${p.texte}`;
export const CENTRE = { lat: 47.0, lon: -74.0, zoom: 4.8 };

// Dessin sur la carte (ctx en pixels CSS). proj(lat, lon) -> {x, y}; pxParKm selon la latitude du centre.
export function dessiner(ctx, view, periode){
  const { W, H, proj, pxParKm } = view;
  ctx.save();
  ctx.font = "600 13px 'Avenir Next', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  const label = (t, x, y) => { ctx.lineWidth = 4; ctx.strokeStyle = "rgba(5,12,20,0.85)"; ctx.strokeText(t, x, y); ctx.fillStyle = "#fff"; ctx.fillText(t, x, y); };
  for (const z of periode.zones){
    const c = proj(z.lat, z.lon), r = z.r * pxParKm;
    if (c.x < -r || c.x > W + r || c.y < -r || c.y > H + r) continue;
    const col = FAMILLES[z.f].couleur, a = z.faible ? 0.18 : 0.5;
    const g = ctx.createRadialGradient(c.x, c.y, r * 0.1, c.x, c.y, r);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2); ctx.fill();
    label(z.n, c.x, c.y);
  }
  for (const p of periode.points){
    const c = proj(p.lat, p.lon);
    if (c.x < -20 || c.x > W + 20 || c.y < -20 || c.y > H + 20) continue;
    ctx.fillStyle = `rgb(${FAMILLES[p.f].couleur})`; ctx.strokeStyle = "#fff"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(c.x, c.y, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.font = "600 12px 'Avenir Next', sans-serif"; label(p.n, c.x, c.y - 15);
  }
  ctx.restore();
}
