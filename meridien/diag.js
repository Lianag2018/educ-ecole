import { earthSrc } from "./earth.js";
import { vertexSource, fragmentSource } from "./shaders.js";

const grid = document.querySelector("#grid");
const info = document.querySelector("#info");

const flatVs = `
attribute vec2 a;
varying vec2 vUv;
void main(){ vUv = a * 0.5 + 0.5; gl_Position = vec4(a, 0.0, 1.0); }
`;
const flatFs = `
precision highp float;
varying vec2 vUv;
uniform sampler2D t;
uniform vec4 reg;
void main(){ gl_FragColor = vec4(texture2D(t, vec2(reg.x + vUv.x * reg.z, reg.y + (1.0 - vUv.y) * reg.w)).rgb, 1.0); }
`;

function compile(gl, type, src){
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  return sh;
}
function program(gl, vs, fs){
  const p = gl.createProgram();
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, vs));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, "a");
  gl.linkProgram(p);
  gl.useProgram(p);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  return p;
}
function texture(gl, source, mips){
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  if (mips) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
function panel(label){
  const fig = document.createElement("figure");
  const c = document.createElement("canvas");
  c.width = 600;
  c.height = 400;
  const cap = document.createElement("figcaption");
  cap.textContent = label;
  fig.append(c, cap);
  grid.append(fig);
  return c.getContext("webgl", { antialias: true, alpha: false });
}
function flat(label, source, mips, reg){
  const gl = panel(label);
  const p = program(gl, flatVs, flatFs);
  gl.viewport(0, 0, 600, 400);
  texture(gl, source, mips);
  gl.uniform1i(gl.getUniformLocation(p, "t"), 0);
  gl.uniform4f(gl.getUniformLocation(p, "reg"), reg[0], reg[1], reg[2], reg[3]);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}
function sphere(label, source){
  const gl = panel(label);
  const p = program(gl, vertexSource, fragmentSource(false));
  gl.viewport(0, 0, 600, 400);
  texture(gl, source, true);
  gl.uniform1i(gl.getUniformLocation(p, "uTex"), 0);
  gl.uniform2f(gl.getUniformLocation(p, "uRes"), 600, 400);
  gl.uniform1f(gl.getUniformLocation(p, "uRot"), 15 * Math.PI / 180 + Math.PI / 2);
  gl.uniform1f(gl.getUniformLocation(p, "uTilt"), 15 * Math.PI / 180);
  gl.uniform1f(gl.getUniformLocation(p, "uZoom"), 1.6);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

const img = new Image();
img.onload = () => {
  const east = [0.5, 0.278, 0.25, 0.444];
  const west = [0.25, 0.278, 0.25, 0.444];
  const half = document.createElement("canvas");
  half.width = 2048;
  half.height = 1024;
  half.getContext("2d").drawImage(img, 0, 0, 2048, 1024);
  flat("A : est de Greenwich, 4096, adouci", img, true, east);
  flat("B : est de Greenwich, 4096, sans adoucissement", img, false, east);
  flat("C : est de Greenwich, 2048, adouci", half, true, east);
  flat("D : OUEST de Greenwich, 4096, adouci", img, true, west);
  sphere("E : globe (dessin normal), 4096", img);
  const t = document.createElement("canvas").getContext("webgl");
  const dbg = t.getExtension("WEBGL_debug_renderer_info");
  info.textContent = [
    "Image : " + img.naturalWidth + "×" + img.naturalHeight,
    "Taille max de texture : " + t.getParameter(t.MAX_TEXTURE_SIZE),
    "Précision haute (fragments) : " + t.getShaderPrecisionFormat(t.FRAGMENT_SHADER, t.HIGH_FLOAT).precision + " bits",
    "Puce : " + (dbg ? t.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : "inconnue"),
    "Écran : " + innerWidth + "×" + innerHeight + " ×" + devicePixelRatio
  ].join("\n");
};
img.src = earthSrc;
