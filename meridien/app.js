import { places } from "./stories.js";
import { earthSrc } from "./earth.js";
import { photos } from "./photos.js";
import { vertexSource, fragmentSource } from "./shaders.js";
import { sunPosition } from "./sun.js";
import { createMap } from "./carte.js";
import { periodes, dessiner, CENTRE, texteEpoque } from "./nations.js";
import { lignes, texteEvenement } from "./lignes.js";
import { sources } from "./sources.js";

const canvas = document.querySelector("#view");
const dots = document.querySelector("#dots");
const listen = document.querySelector("#listen");
const title = document.querySelector("#title");
const where = document.querySelector("#where");
const text = document.querySelector("#text");
const chapters = document.querySelector("#chapters");
const list = document.querySelector("#list");
const photo = document.querySelector("#photo");
const card = document.querySelector("#card");
const photoImg = document.querySelector("#photo-img");
const photoCredit = document.querySelector("#photo-credit");

const gl = canvas.getContext("webgl", { antialias: true, alpha: false });
let mode = "adulte";   // un seul mode : le texte adulte (le texte enfants reste dans les données)
let place = places[0];
let chapter = place.chapters[0];
// Vue : rot/tilt/zoom sont les valeurs affichées, t* les cibles (animation douce).
let rot = 0, tilt = 0, zoom = 1.3;
let tRot = 0, tTilt = 0, tZoom = 1.3;
const ZMIN = 1, ZMAX = 20;
const pointers = new Map();
let gesture = null;
let speaking = false;
let timer = 0;

function shader(type, src){
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}
function link(withDetail){
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, fragmentSource(withDetail)));
  gl.bindAttribLocation(prog, 0, "a");
  gl.linkProgram(prog);
  const at = (name) => gl.getUniformLocation(prog, name);
  return { prog, uTex: at("uTex"), uRes: at("uRes"), uRot: at("uRot"), uTilt: at("uTilt"), uZoom: at("uZoom"), uDet: at("uDet"), uBox: at("uBox"), uNight: at("uNight"), uSun: at("uSun") };
}
const plain = link(false);
const detailed = link(true);
const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

const tex = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, tex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 60, 120, 255]));
const img = new Image();
img.onload = () => {
  let source = img;
  const max = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  if (img.width > max){
    const c = document.createElement("canvas");
    c.width = Math.min(max, 2048);
    c.height = c.width / 2;
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    source = c;
  }
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
};
img.src = earthSrc;

// ---- Nuit : lumières des villes (NASA Black Marble, domaine public), texture 2048 × 1024 ----
const nightTex = gl.createTexture();
gl.activeTexture(gl.TEXTURE2);
gl.bindTexture(gl.TEXTURE_2D, nightTex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([4, 4, 14, 255]));
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.activeTexture(gl.TEXTURE0);
const nightImg = new Image();
nightImg.onload = () => {
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, nightTex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, nightImg);
  gl.activeTexture(gl.TEXTURE0);
};
nightImg.src = "/meridien/night.jpg";

// ---- Soleil : position réelle selon la date et l'heure (UTC) ----
const params = new URLSearchParams(location.search);
const fixed = Date.parse(params.get("heure") || "");
let simMs = Number.isFinite(fixed) ? fixed : Date.now();
let playing = false;
const veille = params.get("veille") === "1";
let lastFrame = 0;
const HOURS_PER_SECOND = 0.5;     // « voir un jour passer » : 24 h en 48 s

// ---- Détail : tuiles NASA GIBS (domaine public) chargées autour de la zone regardée ----
const GIBS = "https://gibs.earthdata.nasa.gov/wmts/epsg4326/best/BlueMarble_NextGeneration/default/2004-08-01/500m";
const DS = 2048, MAXLV = 7, DET_MIN_ZOOM = 3.5;
const D2R = Math.PI / 180;
const detCanvas = document.createElement("canvas");
detCanvas.width = detCanvas.height = DS;
const detCtx = detCanvas.getContext("2d");
const detTex = gl.createTexture();
gl.activeTexture(gl.TEXTURE1);
gl.bindTexture(gl.TEXTURE_2D, detTex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 0]));
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
gl.activeTexture(gl.TEXTURE0);
let detBox = null;       // zone couverte par la texture de détail (radians)
let detSeq = 0;
let detKey = "";
let calm = 0;
const tiles = new Map();

function loadTile(url){
  if (tiles.has(url)){
    const p = tiles.get(url);
    tiles.delete(url);
    tiles.set(url, p);
    return p;
  }
  const p = new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = url;
  });
  tiles.set(url, p);
  if (tiles.size > 300) tiles.delete(tiles.keys().next().value);
  return p;
}

// Zone à couvrir pour la vue actuelle (degrés), ou null si le détail n'est pas utile.
function wantedBox(){
  if (tZoom < DET_MIN_ZOOM) return null;
  const lat = tTilt / D2R;
  if (Math.abs(lat) > 75) return null;
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const dmax = Math.hypot(w, h) / Math.min(w, h);
  const a = Math.asin(Math.min(1, dmax / (0.78 * tZoom))) / D2R;
  const latHalf = Math.min(a, 80);
  const lonHalf = Math.min(a / Math.max(0.25, Math.cos(lat * D2R)), 85);
  let lon = (tRot - Math.PI / 2) / D2R;
  lon = ((lon + 540) % 360) - 180;
  return { lat, lon, lonSpan: lonHalf * 2, latSpan: latHalf * 2 };
}

function chooseLevel(b){
  const need = Math.max(DS / b.lonSpan, DS / b.latSpan);
  let lv = clamp(Math.ceil(Math.log2(need / 1.78)), 3, MAXLV);
  while (lv > 3){
    const size = 288 / 2 ** lv;
    if ((b.lonSpan / size + 2) * (b.latSpan / size + 2) <= 64) break;
    lv--;
  }
  return lv;
}

async function refreshDetail(b){
  const lv = chooseLevel(b);
  const size = 288 / 2 ** lv;
  const cols = 10 * 2 ** (lv - 3), rows = 5 * 2 ** (lv - 3);
  const lonMin = b.lon - b.lonSpan / 2, lonMax = b.lon + b.lonSpan / 2;
  const latMin = b.lat - b.latSpan / 2, latMax = b.lat + b.latSpan / 2;
  const seq = ++detSeq;
  const jobs = [];
  for (let k = Math.floor((lonMin + 180) / size); k <= Math.floor((lonMax + 180) / size); k++){
    for (let r = Math.max(0, Math.floor((90 - latMax) / size)); r <= Math.min(rows - 1, Math.floor((90 - latMin) / size)); r++){
      const c = ((k % cols) + cols) % cols;
      const x = (-180 + k * size - lonMin) / b.lonSpan * DS;
      const y = (latMax - (90 - r * size)) / b.latSpan * DS;
      jobs.push(loadTile(`${GIBS}/${lv}/${r}/${c}.jpeg`).then((im) => ({ im, x, y })));
    }
  }
  const done = await Promise.all(jobs);
  if (seq !== detSeq) return;
  detCtx.clearRect(0, 0, DS, DS);
  const tw = size / b.lonSpan * DS + 1, th = size / b.latSpan * DS + 1;
  let drawn = 0;
  for (const t of done){ if (t.im){ detCtx.drawImage(t.im, t.x, t.y, tw, th); drawn++; } }
  if (!drawn) return;
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, detTex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, detCanvas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
  gl.activeTexture(gl.TEXTURE0);
  detBox = { lon: b.lon * D2R, lat: b.lat * D2R, lonSpan: b.lonSpan * D2R, latSpan: b.latSpan * D2R };
  detKey = `${lv}|${Math.round(b.lat)}|${Math.round(b.lon)}|${Math.round(b.lonSpan)}`;
}

// Quand la vue est stable, on (re)charge le détail si la zone ou le niveau ont changé.
function watchDetail(){
  const still = pointers.size === 0 && Math.abs(tRot - rot) < 0.0005 && Math.abs(tTilt - tilt) < 0.0005 && Math.abs(tZoom - zoom) < 0.002;
  calm = still ? calm + 1 : 0;
  if (calm !== 20) return;
  const b = wantedBox();
  if (!b || chooseLevel(b) <= 3) return;
  const key = `${chooseLevel(b)}|${Math.round(b.lat)}|${Math.round(b.lon)}|${Math.round(b.lonSpan)}`;
  if (key !== detKey) refreshDetail(b);
}

// Point (lat, lon réels) -> repère de l'écran (x droite, y haut, z vers nous).
function project(lat, lon){
  const la = lat * Math.PI / 180;
  const lo = lon * Math.PI / 180;
  const x = Math.cos(la) * Math.cos(lo);
  const y = Math.sin(la);
  const z = -Math.cos(la) * Math.sin(lo);
  const c = Math.cos(rot), s = Math.sin(rot);
  const x1 = c * x - s * z;
  const z1 = s * x + c * z;
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  return { x: x1, y: ct * y - st * z1, z: st * y + ct * z1 };
}

function resize(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(canvas.clientWidth * dpr);
  canvas.height = Math.floor(canvas.clientHeight * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);
}
window.addEventListener("resize", resize);
resize();

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
let overshoot = 0;
function setZoom(z){
  if (z > ZMAX && tZoom >= ZMAX - 0.01){
    overshoot += Math.log(z / tZoom);
    if (overshoot > 0.18){ overshoot = 0; openStreets(); return; }
  } else if (z < ZMAX * 0.95){ overshoot = 0; }
  tZoom = clamp(z, ZMIN, ZMAX);
}

function stepSun(){
  const now = performance.now();
  const dt = lastFrame ? Math.min(0.1, (now - lastFrame) / 1000) : 0;
  lastFrame = now;
  if (playing){
    const hours = dt * HOURS_PER_SECOND;
    simMs += hours * 3600000;
    // Globe entier : la Terre tourne vers l'est sous le soleil; en gros plan, la vue reste sur le lieu.
    if (zoom < 2.5 && !carte.isOpen){
      const turn = hours * 15 * D2R;
      rot -= turn; tRot -= turn;
    }
  } else if (!Number.isFinite(fixed)){
    simMs = Date.now();
  }
  if (veille){
    const turn = dt * 0.04;
    rot -= turn; tRot -= turn;
  }
  sun = sunPosition(simMs);
  updateClock();
  if (carte.isOpen){
    const c = carte.center();
    const la = c.lat * D2R, lo = c.lon * D2R;
    const up = Math.cos(la) * Math.cos(lo) * sun.vec[0] + Math.sin(la) * sun.vec[1] - Math.cos(la) * Math.sin(lo) * sun.vec[2];
    const nuit = clamp((0.06 - up) / 0.14, 0, 1);
    carte.setNight(nationsMode ? 0 : nuit);
    mapNote.hidden = nationsMode || nuit < 0.6;
  }
}

// ---- Vue rues : carte satellite autour du centre de la vue ----
const mapCanvas = document.querySelector("#map");
const mapExit = document.querySelector("#map-exit");
const mapLayers = document.querySelector("#map-layers");
const mapNote = document.querySelector("#map-note");
const creditEl = document.querySelector("#credit");
const creditGlobe = creditEl.textContent;
const carte = createMap(mapCanvas, { onZoomOutMax: () => closeStreets() });
function setLayer(name){
  carte.setLayer(name);
  document.querySelector("#layer-satellite").setAttribute("aria-pressed", name === "satellite" ? "true" : "false");
  document.querySelector("#layer-plan").setAttribute("aria-pressed", name === "plan" ? "true" : "false");
  creditEl.textContent = carte.credit();
}
const nationsBtn = document.querySelector("#nations-btn");
const nationsEl = document.querySelector("#nations");
const nationsRange = document.querySelector("#nations-range");
const nationsPlay = document.querySelector("#nations-play");
let nationsMode = false, nationsTimer = 0;
function showNations(){
  sayStop();
  const p = periodes[Number(nationsRange.value)];
  document.querySelector("#nations-titre").textContent = p.label;
  document.querySelector("#nations-texte").textContent = p.texte;
  carte.setOverlay((ctx, view) => dessiner(ctx, view, p));
}
function stopNationsPlay(){
  sayStop(); clearInterval(nationsTimer); nationsTimer = 0; nationsPlay.textContent = "▶ Faire défiler le temps"; }
function openNations(){
  if (carte.isOpen) return;
  nationsMode = true;
  nationsRange.max = String(periodes.length - 1);
  nationsRange.value = "0";
  document.querySelector("#nations-reperes").replaceChildren(...periodes.map((p) => { const s = document.createElement("span"); s.textContent = p.label; return s; }));
  openStreets(CENTRE.lat, CENTRE.lon, CENTRE.zoom);
  carte.setLayer("plan");
  setLayer("plan");
  document.body.classList.add("nations-open");
  nationsEl.hidden = false;
  if (window.innerWidth > 800) carte.panBy(Math.min(190, window.innerWidth * 0.18), 0); else carte.panBy(0, -Math.min(150, window.innerHeight * 0.14));
  showNations();
}
nationsBtn.addEventListener("click", openNations);
document.querySelector("#nations-listen").addEventListener("click", (ev) => say(texteEpoque(periodes[Number(nationsRange.value)]), ev.currentTarget));
nationsRange.addEventListener("input", () => { stopNationsPlay(); showNations(); });
nationsPlay.addEventListener("click", () => {
  if (nationsTimer){ stopNationsPlay(); return; }
  if (Number(nationsRange.value) >= periodes.length - 1) nationsRange.value = "0";
  showNations();
  nationsPlay.textContent = "❚❚ Pause";
  nationsTimer = setInterval(() => {
    const i = Number(nationsRange.value) + 1;
    if (i >= periodes.length){ stopNationsPlay(); return; }
    nationsRange.value = String(i);
    showNations();
  }, 4500);
});
function openStreets(lat, lon, zoomMap){
  if (carte.isOpen) return;
  if (typeof lat !== "number"){
    lon = (tRot - Math.PI / 2) / D2R;
    lon = lon - 360 * Math.floor((lon + 180) / 360);
    lat = tTilt / D2R; zoomMap = 9;
  }
  carte.open(lat, lon, zoomMap);
  document.body.classList.add("map-open");
  mapExit.hidden = false;
  mapLayers.hidden = false;
  creditEl.style.display = "block";
  setLayer(carte.layer);
  togglePhoto(false);
}
function closeStreets(){
  if (!carte.isOpen) return;
  const c = carte.close();
  carte.setOverlay(null);
  nationsMode = false;
  document.body.classList.remove("nations-open");
  stopNationsPlay();
  nationsEl.hidden = true;
  document.body.classList.remove("map-open");
  mapExit.hidden = true;
  mapLayers.hidden = true;
  mapNote.hidden = true;
  creditEl.textContent = creditGlobe;
  creditEl.style.display = "";
  aim({ lat: c.lat, lon: c.lon }, 8);
  rot = tRot; tilt = tTilt;
}
document.querySelector("#street").addEventListener("click", () => openStreets());
mapExit.addEventListener("click", closeStreets);
document.querySelector("#layer-satellite").addEventListener("click", () => setLayer("satellite"));
document.querySelector("#layer-plan").addEventListener("click", () => setLayer("plan"));

let sun = sunPosition(simMs);
const clockEl = document.querySelector("#clock");
const playBtn = document.querySelector("#sun-play");
const nowBtn = document.querySelector("#sun-now");
let clockText = "";
function updateClock(){
  const d = new Date(simMs);
  const heure = d.toLocaleTimeString("fr-CA", { timeZone: "America/Toronto", hour: "2-digit", minute: "2-digit" });
  const jour = d.toLocaleDateString("fr-CA", { timeZone: "America/Toronto", day: "numeric", month: "long" });
  // Le lieu choisi est-il dans le jour ou dans la nuit ?
  const la = place.lat * D2R, lo = place.lon * D2R;
  const up = Math.cos(la) * Math.cos(lo) * sun.vec[0] + Math.sin(la) * sun.vec[1] - Math.cos(la) * Math.sin(lo) * sun.vec[2];
  const etat = up > 0.04 ? "jour" : up < -0.04 ? "nuit" : "crépuscule";
  const t = `Au Québec : ${jour}, ${heure} · ${place.name} : ${etat}`;
  if (t !== clockText){ clockText = t; clockEl.textContent = t; }
}
function setPlaying(on){
  playing = on;
  playBtn.setAttribute("aria-pressed", on ? "true" : "false");
  playBtn.textContent = on ? "Pause" : "Voir un jour passer";
}
playBtn.addEventListener("click", () => setPlaying(!playing));
nowBtn.addEventListener("click", () => { setPlaying(false); simMs = Date.now(); });

function draw(){
  stepSun();
  if (carte.isOpen){ requestAnimationFrame(draw); return; }
  rot += (tRot - rot) * 0.14;
  tilt += (tTilt - tilt) * 0.14;
  zoom += (tZoom - zoom) * 0.16;
  const useDetail = !!detBox && zoom >= DET_MIN_ZOOM * 0.9;
  const P = useDetail ? detailed : plain;
  gl.useProgram(P.prog);
  gl.uniform2f(P.uRes, canvas.width, canvas.height);
  gl.uniform1f(P.uRot, rot);
  gl.uniform1f(P.uTilt, tilt);
  gl.uniform1f(P.uZoom, zoom);
  gl.uniform1i(P.uTex, 0);
  gl.uniform1i(P.uNight, 2);
  gl.uniform3f(P.uSun, sun.vec[0], sun.vec[1], sun.vec[2]);
  if (useDetail){
    gl.uniform1i(P.uDet, 1);
    gl.uniform4f(P.uBox, detBox.lon, detBox.lat, detBox.lonSpan, detBox.latSpan);
  }
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const rad = 0.78 * Math.min(w, h) * 0.5 * zoom;
  const cx = w / 2, cy = h / 2;
  for (const button of dots.children){
    const p = project(Number(button.dataset.lat), Number(button.dataset.lon));
    if (p.z < 0.08){ button.style.display = "none"; continue; }
    button.style.display = "block";
    button.style.left = (cx + p.x * rad) + "px";
    button.style.top = (cy - p.y * rad) + "px";
  }
  watchDetail();
  requestAnimationFrame(draw);
}

function showPhoto(){
  const base = photos[place.id];
  const item = base && ((base.chapters && base.chapters[chapter.id]) || base);
  photo.hidden = !item;
  if (!item) return;
  if (photoImg.getAttribute("src") !== item.src) photoImg.src = item.src;
  photoImg.alt = place.name;
  photoCredit.textContent = item.credit;
}
function togglePhoto(open){
  photo.classList.toggle("big", open);
  document.body.classList.toggle("photo-open", open);
}
photo.addEventListener("click", () => togglePhoto(!photo.classList.contains("big")));
window.addEventListener("keydown", (event) => { if (event.key === "Escape"){ togglePhoto(false); closeStreets(); } });

const prevBtn = document.querySelector("#prev");
const nextBtn = document.querySelector("#next");
// Texte en petits paragraphes (2 à 3 phrases) pour mieux lire.
function renderText(line){
  const sentences = line.split(/(?<=[.!?])\s+/);
  const paras = [];
  let cur = "";
  for (const s of sentences){
    if (cur && (cur + " " + s).length > 240){ paras.push(cur); cur = s; } else cur = cur ? cur + " " + s : s;
  }
  if (cur) paras.push(cur);
  text.replaceChildren(...paras.map((p) => { const el = document.createElement("p"); el.textContent = p; return el; }));
}
function go(step){
  const i = place.chapters.indexOf(chapter) + step;
  if (i < 0 || i >= place.chapters.length) return;
  chapter = place.chapters[i];
  show();
  card.scrollTop = 0;
  if (speaking) speak();
}
prevBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => go(1));
// ---- Sources historiques du lieu (liens externes, pour un adulte) ----
const srcBtn = document.querySelector("#sources-btn");
const srcBox = document.querySelector("#sources");
function renderSources(){
  const list = sources[place.id] || [];
  srcBtn.hidden = !list.length;
  srcBox.hidden = true;
  srcBtn.setAttribute("aria-expanded", "false");
  const intro = document.createElement("p");
  intro.textContent = "Pages consultées pour écrire cette histoire. À lire avec un adulte : ce sont des ouvrages de référence et des sites officiels, qui ne disent pas toujours la même chose.";
  const ul = document.createElement("ul");
  for (const s of list){
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = s.url; a.textContent = s.titre; a.target = "_blank"; a.rel = "noopener noreferrer";
    li.append(a);
    ul.append(li);
  }
  srcBox.replaceChildren(intro, ul);
}
srcBtn.addEventListener("click", () => {
  srcBox.hidden = !srcBox.hidden;
  srcBtn.setAttribute("aria-expanded", srcBox.hidden ? "false" : "true");
  if (!srcBox.hidden) srcBox.scrollIntoView({ block: "nearest" });
});
// ---- Ligne du temps : années importantes du lieu, le globe se tourne vers l'endroit ----
const tlBtn = document.querySelector("#timeline-btn");
const tlEl = document.querySelector("#timeline");
const tlYears = document.querySelector("#timeline-years");
const tlPrev = document.querySelector("#timeline-prev");
const tlNext = document.querySelector("#timeline-next");
const tlPlay = document.querySelector("#timeline-play");
let tlIndex = 0, tlTimer = 0, tlAuto = false;
function tlShow(i){
  sayStop();
  const events = lignes[place.id] || [];
  if (!events.length) return;
  tlIndex = Math.max(0, Math.min(events.length - 1, i));
  const e = events[tlIndex];
  [...tlYears.children].forEach((b, k) => b.setAttribute("aria-selected", k === tlIndex ? "true" : "false"));
  const cur = tlYears.children[tlIndex];
  if (cur) tlYears.scrollTo({ left: Math.max(0, cur.offsetLeft - tlYears.clientWidth / 2 + cur.clientWidth / 2), behavior: "smooth" });
  document.querySelector("#timeline-titre").textContent = e.an + " · " + e.titre;
  document.querySelector("#timeline-texte").textContent = e.texte;
  const fig = document.querySelector("#timeline-fig");
  fig.hidden = !e.img;
  if (e.img){
    document.querySelector("#timeline-img").src = e.img.src;
    document.querySelector("#timeline-img").alt = e.titre;
    document.querySelector("#timeline-credit").textContent = e.img.credit;
  }
  tlPrev.disabled = tlIndex === 0;
  tlNext.disabled = tlIndex === events.length - 1;
  if (typeof e.lat === "number" && !carte.isOpen){ aim({ lat: e.lat, lon: e.lon }, Math.max(tZoom, 2.2)); }
}
function tlStop(){ tlAuto = false; clearTimeout(tlTimer); tlTimer = 0; sayStop(); tlPlay.textContent = "▶ Faire défiler"; }
// Lecture automatique : chaque événement est lu à voix haute, puis on passe au suivant.
function tlAutoStep(i){
  if (!tlAuto) return;
  const events = lignes[place.id] || [];
  tlShow(i);
  const e = events[i];
  sayThen(texteEvenement(e), () => {
    if (!tlAuto) return;
    tlTimer = setTimeout(() => {
      if (!tlAuto) return;
      if (i + 1 >= events.length){ tlStop(); return; }
      tlAutoStep(i + 1);
    }, 1500);
  });
}
function tlOpen(){
  const events = lignes[place.id] || [];
  if (!events.length) return;
  document.querySelector("#timeline-lieu").textContent = "Ligne du temps : " + place.name;
  tlYears.replaceChildren(...events.map((e, k) => { const b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "tab"); b.textContent = e.an; b.addEventListener("click", () => { tlStop(); tlShow(k); }); return b; }));
  tlEl.hidden = false;
  document.body.classList.add("timeline-open");
  tlShow(0);
}
function tlClose(){ tlStop(); sayStop(); tlEl.hidden = true; document.body.classList.remove("timeline-open"); }
tlBtn.addEventListener("click", tlOpen);
document.querySelector("#timeline-close").addEventListener("click", tlClose);
tlPrev.addEventListener("click", () => { tlStop(); tlShow(tlIndex - 1); });
tlNext.addEventListener("click", () => { tlStop(); tlShow(tlIndex + 1); });
document.querySelector("#timeline-listen").addEventListener("click", (ev) => { const e = (lignes[place.id] || [])[tlIndex]; if (e) say(texteEvenement(e), ev.currentTarget); });
tlPlay.addEventListener("click", () => {
  if (tlAuto){ tlStop(); return; }
  const n = (lignes[place.id] || []).length;
  tlAuto = true;
  tlPlay.textContent = "❚❚ Pause";
  tlAutoStep(tlIndex >= n - 1 ? 0 : tlIndex);
});
function show(){
  showPhoto();
  nationsBtn.hidden = place.id !== "notrepays";
  tlBtn.hidden = !(lignes[place.id] && lignes[place.id].length);
  renderSources();
  if (!tlEl.hidden){ tlClose(); }
  where.textContent = place.region;
  title.textContent = place.name;
  renderText(mode === "enfant" ? chapter.kid : chapter.adult);
  const idx = place.chapters.indexOf(chapter);
  prevBtn.disabled = idx <= 0;
  nextBtn.disabled = idx >= place.chapters.length - 1;
  chapters.replaceChildren();
  for (const item of place.chapters){
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = item.title;
    b.setAttribute("aria-pressed", item.id === chapter.id ? "true" : "false");
    if (item.id === chapter.id) queueMicrotask(() => chapters.scrollTo({ left: Math.max(0, b.offsetLeft - 40), behavior: "auto" }));
    b.addEventListener("click", () => { chapter = item; show(); if (speaking) speak(); });
    chapters.append(b);
  }
  for (const button of dots.children) button.setAttribute("aria-current", button.dataset.id === place.id ? "true" : "false");
  for (const button of list.children) button.setAttribute("aria-current", button.dataset.id === place.id ? "true" : "false");
}

function aim(item, z){
  const la = item.lat * Math.PI / 180;
  const L = item.lon * Math.PI / 180;
  tTilt = clamp(la, -1.2, 1.2);
  let r = L + Math.PI / 2;
  r += Math.round((rot - r) / (2 * Math.PI)) * 2 * Math.PI;
  tRot = r;
  if (z) setZoom(z);
}

function choose(next){
  place = next;
  chapter = next.chapters[0];
  aim(next, Math.max(tZoom, 1.7));
  show();
  if (speaking) speak();
}

// Belle voix : enregistrements de la narratrice (même manifeste que le reste de l'app); sinon voix de l'appareil.
let clips = {};
fetch("/audio/manifest.json").then((r) => r.ok ? r.json() : null).then((m) => { if (m && m.clips) clips = m.clips; }).catch(() => {});
const player = new Audio();
player.preload = "auto";
// Vitesse de lecture (sans changer la hauteur de la voix) : choisie une fois, gardée sur cet appareil.
const VITESSES = [1, 1.2, 1.4, 1.6];
let vitesse = 1.2;
try { const g = Number(localStorage.getItem("globe-vitesse")); if (VITESSES.includes(g)) vitesse = g; } catch (e) { /* stockage indisponible */ }
function appliquerVitesse(){
  player.defaultPlaybackRate = vitesse;
  player.playbackRate = vitesse;
  document.querySelectorAll(".speed-btn").forEach((b) => { b.textContent = "⏩ " + String(vitesse).replace(".", ",") + "×"; });
}
document.querySelectorAll(".speed-btn").forEach((b) => b.addEventListener("click", () => {
  vitesse = VITESSES[(VITESSES.indexOf(vitesse) + 1) % VITESSES.length];
  try { localStorage.setItem("globe-vitesse", String(vitesse)); } catch (e) { /* stockage indisponible */ }
  appliquerVitesse();
}));
appliquerVitesse();
player.addEventListener("ended", () => { speaking = false; listen.textContent = "Écouter l'histoire"; });
function stop(){
  player.pause();
  speaking = false;
  listen.textContent = "Écouter l'histoire";
  if (timer){ clearInterval(timer); timer = 0; }
  speechSynthesis.cancel();
}
function speak(){
  const synth = speechSynthesis;
  const line = mode === "enfant" ? chapter.kid : chapter.adult;
  synth.cancel();
  player.pause();
  const file = clips[line];
  if (file && /^[a-f0-9]{64}\.mp3$/.test(file)){
    if (timer){ clearInterval(timer); timer = 0; }
    player.src = "/audio/" + file;
    player.playbackRate = vitesse;
    speaking = true;
    listen.textContent = "Stop";
    player.play().catch(() => { speaking = false; listen.textContent = "Écouter l'histoire"; });
    return;
  }
  const utter = new SpeechSynthesisUtterance(line);
  utter.lang = "fr-CA";
  const voices = synth.getVoices();
  utter.voice = voices.find((v) => v.lang.toLowerCase() === "fr-ca") || voices.find((v) => v.lang.toLowerCase().startsWith("fr")) || null;
  utter.rate = Math.min(2, vitesse);
  utter.onend = () => { speaking = false; listen.textContent = "Écouter l'histoire"; if (timer){ clearInterval(timer); timer = 0; } };
  speaking = true;
  listen.textContent = "Stop";
  synth.speak(utter);
  if (timer) clearInterval(timer);
  timer = setInterval(() => { if (!synth.speaking) return; synth.pause(); synth.resume(); }, 10000);
}

let sayBtn = null;
function sayStop(){
  player.pause();
  speechSynthesis.cancel();
  if (sayBtn){ sayBtn.textContent = sayBtn.dataset.idle; sayBtn = null; }
}
function say(text, btn){
  if (sayBtn === btn){ sayStop(); return; }
  stop();
  sayStop();
  btn.dataset.idle = btn.dataset.idle || btn.textContent;
  sayBtn = btn;
  btn.textContent = "■ Stop";
  const done = () => { if (sayBtn === btn){ btn.textContent = btn.dataset.idle; sayBtn = null; } };
  const file = clips[text];
  if (file && /^[a-f0-9]{64}\.mp3$/.test(file)){
    player.src = "/audio/" + file;
    player.playbackRate = vitesse;
    player.addEventListener("ended", done, { once: true });
    player.play().catch(done);
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-CA";
  const voices = speechSynthesis.getVoices();
  utter.voice = voices.find((x) => x.lang.toLowerCase() === "fr-ca") || voices.find((x) => x.lang.toLowerCase().startsWith("fr")) || null;
  utter.rate = Math.min(2, vitesse);
  utter.onend = done;
  speechSynthesis.speak(utter);
}
function sayThen(text, cb){
  stop();
  sayStop();
  let fini = false;
  const fin = () => { if (fini) return; fini = true; cb(); };
  const file = clips[text];
  if (file && /^[a-f0-9]{64}\.mp3$/.test(file)){
    player.src = "/audio/" + file;
    player.playbackRate = vitesse;
    player.addEventListener("ended", fin, { once: true });
    player.play().catch(() => setTimeout(fin, 7000));
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "fr-CA";
  const voices = speechSynthesis.getVoices();
  utter.voice = voices.find((x) => x.lang.toLowerCase() === "fr-ca") || voices.find((x) => x.lang.toLowerCase().startsWith("fr")) || null;
  utter.rate = Math.min(2, vitesse);
  utter.onend = fin;
  utter.onerror = () => setTimeout(fin, 4000);
  speechSynthesis.speak(utter);
  setTimeout(() => { if (!speechSynthesis.speaking) fin(); }, 8000);   // sécurité : voix indisponible
}
listen.addEventListener("click", () => { sayStop(); speaking ? stop() : speak(); });

for (const item of places){
  const dot = document.createElement("button");
  dot.type = "button";
  dot.dataset.id = item.id;
  dot.dataset.lat = String(item.lat);
  dot.dataset.lon = String(item.lon);
  dot.setAttribute("aria-label", item.name);
  dot.addEventListener("click", (event) => { event.stopPropagation(); choose(item); });
  dots.append(dot);
  const chip = document.createElement("button");
  chip.type = "button";
  chip.dataset.id = item.id;
  chip.textContent = item.name;
  chip.addEventListener("click", () => choose(item));
  list.append(chip);
}

function span(){
  const [p, q] = [...pointers.values()];
  return Math.hypot(p.x - q.x, p.y - q.y);
}
canvas.addEventListener("pointerdown", (event) => {
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  canvas.setPointerCapture(event.pointerId);
  gesture = pointers.size === 2
    ? { pinch: span(), zoom: tZoom }
    : { x: event.clientX, y: event.clientY, rot: tRot, tilt: tTilt };
});
canvas.addEventListener("pointermove", (event) => {
  if (!pointers.has(event.pointerId)) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (!gesture) return;
  if (pointers.size >= 2 && gesture.pinch){
    setZoom(gesture.zoom * span() / gesture.pinch);
    return;
  }
  const k = 0.005 / Math.max(1, tZoom);
  tRot = gesture.rot - (event.clientX - gesture.x) * k;
  tTilt = clamp(gesture.tilt + (event.clientY - gesture.y) * k, -1.2, 1.2);
  rot = tRot;
  tilt = tTilt;
});
function release(event){
  pointers.delete(event.pointerId);
  const left = [...pointers.values()][0];
  gesture = left ? { x: left.x, y: left.y, rot: tRot, tilt: tTilt } : null;
}
canvas.addEventListener("pointerup", release);
canvas.addEventListener("pointercancel", release);
window.addEventListener("wheel", (event) => {
  if (event.target.closest("#card, #list")) return;
  event.preventDefault();
  if (carte.isOpen){ carte.zoomWheel(event.deltaY, event.clientX, event.clientY); return; }
  setZoom(tZoom * Math.exp(-event.deltaY * 0.0015));
}, { passive: false });
document.querySelector("#zoom-in").addEventListener("click", () => { if (carte.isOpen) carte.zoomBy(1.5); else setZoom(tZoom * 1.5); });
document.querySelector("#zoom-out").addEventListener("click", () => { if (carte.isOpen) carte.zoomBy(1 / 1.5); else setZoom(tZoom / 1.5); });

aim(place, 1.3);
if (veille){
  document.body.classList.add("veille");
  document.querySelector("#veille-hint").hidden = false;
  tTilt = 0.42;
  tZoom = 1.12;
  const leave = () => location.replace("/");
  setTimeout(() => { for (const type of ["pointerdown", "keydown"]) window.addEventListener(type, leave, { once: true }); }, 800);
}
rot = tRot;
tilt = tTilt;
zoom = tZoom;
show();
requestAnimationFrame(draw);
