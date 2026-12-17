import { places } from "./stories.js";
import { earthSrc } from "./earth.js";

const canvas = document.querySelector("#view");
const dots = document.querySelector("#dots");
const listen = document.querySelector("#listen");
const title = document.querySelector("#title");
const where = document.querySelector("#where");
const text = document.querySelector("#text");
const chapters = document.querySelector("#chapters");
const list = document.querySelector("#list");
const kidBtn = document.querySelector("#kid");
const adultBtn = document.querySelector("#adult");

const gl = canvas.getContext("webgl", { antialias: true, alpha: false });
let mode = "enfant";
let place = places[0];
let chapter = place.chapters[0];
// Vue : rot/tilt/zoom sont les valeurs affichées, t* les cibles (animation douce).
let rot = 0, tilt = 0, zoom = 1.3;
let tRot = 0, tTilt = 0, tZoom = 1.3;
const ZMIN = 1, ZMAX = 4;
const pointers = new Map();
let gesture = null;
let speaking = false;
let timer = 0;

const hasDeriv = !!gl.getExtension("OES_standard_derivatives");
const vs = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`;
const fs = (hasDeriv ? "#extension GL_OES_standard_derivatives : enable\n" : "") + `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uRot;
uniform float uTilt;
uniform float uZoom;
void main(){
  float hs = min(uRes.x, uRes.y) * 0.5;
  vec2 p = (gl_FragCoord.xy - uRes * 0.5) / hs / uZoom;
  float R = 0.78;
  float r = length(p);
  if(r > R){ gl_FragColor = vec4(0.027, 0.063, 0.094, 1.0); return; }
  float z = sqrt(max(0.0, R*R - r*r));
  vec3 v = normalize(vec3(p, z));
  float ct = cos(uTilt), st = sin(uTilt);
  vec3 n = vec3(v.x, ct*v.y + st*v.z, -st*v.y + ct*v.z);
  float c = cos(uRot), s = sin(uRot);
  n = vec3(c*n.x + s*n.z, n.y, -s*n.x + c*n.z);
  float u = 0.5 - atan(n.z, n.x) / 6.2831853;
  float w = 0.5 - asin(clamp(n.y, -1.0, 1.0)) / 3.1415926;
  float u2 = fract(u + 0.5) - 0.5;
` + (hasDeriv ? "  if(fwidth(u2) < fwidth(u)) u = u2;\n" : "") + `
  vec3 col = texture2D(uTex, vec2(u, w)).rgb;
  float light = 0.62 + 0.55 * max(0.0, dot(v, normalize(vec3(-0.35, 0.45, 0.82))));
  float edge = smoothstep(R, R - 0.02 / uZoom, r);
  float haze = 1.0 - 0.35 * pow(1.0 - v.z, 2.0);
  gl_FragColor = vec4(col * light * haze * edge, 1.0);
}
`;

function shader(type, src){
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}
const prog = gl.createProgram();
gl.attachShader(prog, shader(gl.VERTEX_SHADER, vs));
gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, fs));
gl.linkProgram(prog);
gl.useProgram(prog);
const buf = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, buf);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
const loc = gl.getAttribLocation(prog, "a");
gl.enableVertexAttribArray(loc);
gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
const uTex = gl.getUniformLocation(prog, "uTex");
const uRes = gl.getUniformLocation(prog, "uRes");
const uRot = gl.getUniformLocation(prog, "uRot");
const uTilt = gl.getUniformLocation(prog, "uTilt");
const uZoom = gl.getUniformLocation(prog, "uZoom");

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
function setZoom(z){ tZoom = clamp(z, ZMIN, ZMAX); }

function draw(){
  rot += (tRot - rot) * 0.14;
  tilt += (tTilt - tilt) * 0.14;
  zoom += (tZoom - zoom) * 0.16;
  gl.uniform2f(uRes, canvas.width, canvas.height);
  gl.uniform1f(uRot, rot);
  gl.uniform1f(uTilt, tilt);
  gl.uniform1f(uZoom, zoom);
  gl.uniform1i(uTex, 0);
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
  requestAnimationFrame(draw);
}

function show(){
  where.textContent = place.region;
  title.textContent = place.name;
  text.textContent = mode === "enfant" ? chapter.kid : chapter.adult;
  chapters.replaceChildren();
  for (const item of place.chapters){
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = item.title;
    b.setAttribute("aria-pressed", item.id === chapter.id ? "true" : "false");
    b.addEventListener("click", () => { chapter = item; show(); if (speaking) speak(); });
    chapters.append(b);
  }
  for (const button of dots.children) button.setAttribute("aria-current", button.dataset.id === place.id ? "true" : "false");
  for (const button of list.children) button.setAttribute("aria-current", button.dataset.id === place.id ? "true" : "false");
  kidBtn.setAttribute("aria-pressed", mode === "enfant" ? "true" : "false");
  adultBtn.setAttribute("aria-pressed", mode === "adulte" ? "true" : "false");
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
  chapter = next.chapters.find((item) => item.id === "decouverte") || next.chapters[0];
  aim(next, Math.max(tZoom, 1.7));
  show();
  if (speaking) speak();
}

function stop(){
  speaking = false;
  listen.textContent = "Écouter l'histoire";
  if (timer){ clearInterval(timer); timer = 0; }
  speechSynthesis.cancel();
}
function speak(){
  const synth = speechSynthesis;
  const line = mode === "enfant" ? chapter.kid : chapter.adult;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(line);
  utter.lang = "fr-CA";
  const voices = synth.getVoices();
  utter.voice = voices.find((v) => v.lang.toLowerCase() === "fr-ca") || voices.find((v) => v.lang.toLowerCase().startsWith("fr")) || null;
  utter.rate = mode === "enfant" ? 0.9 : 0.98;
  utter.onend = () => { speaking = false; listen.textContent = "Écouter l'histoire"; if (timer){ clearInterval(timer); timer = 0; } };
  speaking = true;
  listen.textContent = "Stop";
  synth.speak(utter);
  if (timer) clearInterval(timer);
  timer = setInterval(() => { if (!synth.speaking) return; synth.pause(); synth.resume(); }, 10000);
}

listen.addEventListener("click", () => speaking ? stop() : speak());
kidBtn.addEventListener("click", () => { mode = "enfant"; show(); if (speaking) speak(); });
adultBtn.addEventListener("click", () => { mode = "adulte"; show(); if (speaking) speak(); });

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
  setZoom(tZoom * Math.exp(-event.deltaY * 0.0015));
}, { passive: false });
document.querySelector("#zoom-in").addEventListener("click", () => setZoom(tZoom * 1.5));
document.querySelector("#zoom-out").addEventListener("click", () => setZoom(tZoom / 1.5));

aim(place, 1.3);
rot = tRot;
tilt = tTilt;
zoom = tZoom;
show();
requestAnimationFrame(draw);
