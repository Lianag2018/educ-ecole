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
let rot = 0.4;
let tilt = 0.35;
let drag = null;
let speaking = false;
let timer = 0;

const vs = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`;
const fs = `
precision mediump float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uRot;
uniform float uTilt;
void main(){
  vec2 p = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
  p.x *= uRes.x / uRes.y;
  float R = 0.72;
  float r = length(p);
  if(r > R){ gl_FragColor = vec4(0.027, 0.063, 0.094, 1.0); return; }
  float z = sqrt(max(0.0, R*R - r*r));
  vec3 n = normalize(vec3(p, z));
  float ct = cos(uTilt), st = sin(uTilt);
  n = vec3(n.x, ct*n.y + st*n.z, -st*n.y + ct*n.z);
  float c = cos(uRot), s = sin(uRot);
  n = vec3(c*n.x + s*n.z, n.y, -s*n.x + c*n.z);
  float lon = atan(n.z, n.x);
  float lat = asin(clamp(n.y, -1.0, 1.0));
  vec2 uv = vec2(0.5 - lon / 6.2831853, 0.5 - lat / 3.1415926);
  vec3 col = texture2D(uTex, uv).rgb;
  float light = 0.42 + 0.7 * max(0.0, dot(normalize(vec3(n.x, n.y, n.z)), normalize(vec3(-0.35, 0.45, 0.8))));
  float rim = smoothstep(R, R - 0.03, r);
  gl_FragColor = vec4(col * light, 1.0);
  gl_FragColor.rgb *= rim;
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

const tex = gl.createTexture();
gl.bindTexture(gl.TEXTURE_2D, tex);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 60, 120, 255]));
const img = new Image();
img.onload = () => {
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
};
img.src = earthSrc;

function project(lat, lon){
  const la = lat * Math.PI / 180;
  const lo = lon * Math.PI / 180;
  let x = Math.cos(la) * Math.cos(lo);
  let y = Math.sin(la);
  let z = Math.cos(la) * Math.sin(lo);
  const c = Math.cos(-rot), s = Math.sin(-rot);
  let x1 = c * x + s * z;
  let z1 = -s * x + c * z;
  const ct = Math.cos(-tilt), st = Math.sin(-tilt);
  let y2 = ct * y + st * z1;
  let z2 = -st * y + ct * z1;
  return { x: x1, y: y2, z: z2 };
}

function resize(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(canvas.clientWidth * dpr);
  canvas.height = Math.floor(canvas.clientHeight * dpr);
  gl.viewport(0, 0, canvas.width, canvas.height);
}
window.addEventListener("resize", resize);
resize();

function draw(){
  if (!drag) rot += 0.0022;
  gl.uniform2f(uRes, canvas.width, canvas.height);
  gl.uniform1f(uRot, rot);
  gl.uniform1f(uTilt, tilt);
  gl.uniform1i(uTex, 0);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  const R = 0.72 * Math.min(w, h) / 2 * (h / Math.min(w, h));
  const radius = 0.72 * Math.min(w, h) * 0.5 * (w >= h ? h / w * (w / h) : 1);
  const rad = 0.72 * Math.min(w / (w / h), h) * 0.5;
  const cx = w / 2, cy = h / 2;
  const scale = rad;
  for (const button of dots.children){
    const lat = Number(button.dataset.lat);
    const lon = Number(button.dataset.lon);
    const p = project(lat, lon);
    if (p.z < 0.08){ button.style.display = "none"; continue; }
    button.style.display = "block";
    button.style.left = (cx + p.x * scale * (w / h > 1 ? h / w : 1) * (w / Math.min(w, h)) ) + "px";
    const sx = cx + (p.x / 0.72) * (0.72 * h / 2) * (w / h);
    const sy = cy - (p.y / 0.72) * (0.72 * h / 2);
    button.style.left = sx + "px";
    button.style.top = sy + "px";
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

function choose(next){
  place = next;
  chapter = next.chapters.find((item) => item.id === "decouverte") || next.chapters[0];
  const p = project(next.lat, next.lon);
  rot = next.lon * Math.PI / 180;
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

canvas.addEventListener("pointerdown", (event) => {
  drag = { x: event.clientX, y: event.clientY, rot, tilt };
  canvas.setPointerCapture(event.pointerId);
});
canvas.addEventListener("pointermove", (event) => {
  if (!drag) return;
  rot = drag.rot + (event.clientX - drag.x) * 0.005;
  tilt = Math.max(-0.6, Math.min(0.8, drag.tilt + (event.clientY - drag.y) * 0.004));
});
canvas.addEventListener("pointerup", () => { drag = null; });

show();
requestAnimationFrame(draw);
