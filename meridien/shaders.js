// Dessin du globe. Deux variantes : de base (sans détail) et avec la texture de détail NASA.
export const vertexSource = `
attribute vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }
`;

export function fragmentSource(withDetail){
  return `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uRot;
uniform float uTilt;
uniform float uZoom;
uniform sampler2D uNight;
uniform vec3 uSun;
${withDetail ? "uniform sampler2D uDet;\nuniform vec4 uBox;" : ""}
void main(){
  float hs = min(uRes.x, uRes.y) * 0.5;
  vec2 p = (gl_FragCoord.xy - uRes * 0.5) / hs / uZoom;
  float R = 0.78;
  float r = length(p);
  float z = sqrt(max(0.0, R * R - r * r));
  vec3 v = normalize(vec3(p, max(z, 0.0001)));
  float ct = cos(uTilt), st = sin(uTilt);
  vec3 n = vec3(v.x, ct * v.y + st * v.z, -st * v.y + ct * v.z);
  float c = cos(uRot), s = sin(uRot);
  n = vec3(c * n.x + s * n.z, n.y, -s * n.x + c * n.z);
  float lon = atan(n.z, n.x);
  float u = 0.5 - lon / 6.2831853;
  float w = 0.5 - asin(clamp(n.y, -1.0, 1.0)) / 3.1415926;
  vec3 col = texture2D(uTex, vec2(u, w)).rgb;
${withDetail ? `
  float dl = -lon - uBox.x;
  dl = dl - 6.2831853 * floor((dl + 3.1415926) / 6.2831853);
  float latR = asin(clamp(n.y, -1.0, 1.0));
  vec2 q = vec2(dl / uBox.z + 0.5, 0.5 - (latR - uBox.y) / uBox.w);
  vec4 dt = texture2D(uDet, clamp(q, 0.002, 0.998));
  float inside = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
  float feather = smoothstep(0.0, 0.05, min(min(q.x, 1.0 - q.x), min(q.y, 1.0 - q.y)));
  col = mix(col, dt.rgb, dt.a * feather * inside);
` : ""}
  float lum = dot(col, vec3(0.299, 0.587, 0.114));
  float ocean = 1.0 - smoothstep(0.05, 0.2, lum);
  col = mix(col, vec3(0.02, 0.08, 0.19) + col * 1.35, ocean * 0.75);
  vec3 sunN = normalize(uSun);
  float sd = dot(n, sunN);
  float dayK = smoothstep(-0.1, 0.14, sd);
  float sunK = 0.5 + 0.62 * clamp(sd, 0.0, 1.0);
  vec3 dayCol = col * sunK;
  float dusk = 1.0 - smoothstep(0.0, 0.22, abs(sd + 0.02));
  dayCol = dayCol + vec3(0.55, 0.22, 0.05) * dusk * 0.16 * dayK;
  vec3 nl = texture2D(uNight, vec2(u, w)).rgb;
  vec3 nightCol = nl * 1.9 + col * 0.045;
  vec3 viewW = vec3(s * ct, st, c * ct);
  vec3 hv = normalize(sunN + viewW);
  float sp = max(dot(n, hv), 0.0);
  sp = sp * sp; sp = sp * sp; sp = sp * sp; sp = sp * sp; sp = sp * sp; sp = sp * sp;
  dayCol = dayCol + vec3(1.0, 0.95, 0.85) * sp * ocean * 0.55 * dayK;
  vec3 lit = mix(nightCol, dayCol, dayK);
  vec3 sv = vec3(c * sunN.x - s * sunN.z, sunN.y, s * sunN.x + c * sunN.z);
  sv = vec3(sv.x, ct * sv.y - st * sv.z, st * sv.y + ct * sv.z);
  float rim = 1.0 - v.z;
  rim = rim * rim;
  float sunSide = smoothstep(-0.35, 0.5, sv.z + 0.35 * rim);
  lit = lit + vec3(0.28, 0.5, 1.0) * rim * (0.12 + 0.75 * sunSide);
  float edge = clamp((R - r) / (0.02 / uZoom), 0.0, 1.0);
  float tilted = 1.0 - v.z;
  float haze = 1.0 - 0.35 * tilted * tilted;
  vec3 sphere = lit * haze * edge;
  vec3 sky = vec3(0.027, 0.063, 0.094);
  vec2 dir = p / max(r, 0.0001);
  float halo = exp(-max(r - R, 0.0) / (0.045 * R));
  float haloSide = 0.18 + 0.82 * smoothstep(-0.5, 0.6, dot(dir, normalize(sv.xy + vec2(0.0001))));
  vec3 aura = vec3(0.25, 0.5, 1.0) * halo * haloSide * 0.55;
  gl_FragColor = vec4(r > R ? sky + aura : sphere, 1.0);
}
`;
}
