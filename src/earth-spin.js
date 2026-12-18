// Petite Terre qui tourne (vraie projection de la carte NASA sur une sphère) pour l'entrée « Le globe ».
const SIZE = 192;
const TILT = 0.38;               // axe de la Terre incliné vers nous : on voit l'hémisphère nord
const TURN_SECONDS = 48;         // un tour complet
export function startEarthSpin(canvas, src = '/meridien/earth-mini.jpg'){
  if (!canvas || !canvas.getContext) return;
  canvas.width = canvas.height = SIZE;
  const ctx = canvas.getContext('2d');
  const img = new Image();
  img.onload = () => {
    const W = img.width, H = img.height;
    const tmp = document.createElement('canvas');
    tmp.width = W; tmp.height = H;
    const tctx = tmp.getContext('2d', { willReadFrequently: true });
    tctx.drawImage(img, 0, 0);
    const tex = tctx.getImageData(0, 0, W, H).data;
    const n = SIZE * SIZE;
    const lon0 = new Float32Array(n), row = new Uint16Array(n), shade = new Float32Array(n), alpha = new Uint8Array(n), rim = new Float32Array(n);
    const ct = Math.cos(TILT), st = Math.sin(TILT);
    for (let j = 0; j < SIZE; j++){
      for (let i = 0; i < SIZE; i++){
        const x = (i + 0.5) / SIZE * 2 - 1, y = 1 - (j + 0.5) / SIZE * 2;
        const r2 = x * x + y * y, k = j * SIZE + i;
        if (r2 >= 1){ alpha[k] = 0; continue; }
        const z = Math.sqrt(1 - r2);
        const y2 = y * ct + z * st, z2 = -y * st + z * ct;
        lon0[k] = Math.atan2(x, z2);
        row[k] = Math.min(H - 1, Math.max(0, Math.floor((0.5 - Math.asin(y2) / Math.PI) * H)));
        const lam = Math.max(0, -0.45 * x + 0.5 * y + 0.74 * z);
        shade[k] = 0.42 + 0.85 * lam;
        rim[k] = (1 - z) * (1 - z);
        alpha[k] = Math.round(255 * Math.min(1, (1 - Math.sqrt(r2)) * SIZE / 2.2));
      }
    }
    const frame = ctx.createImageData(SIZE, SIZE);
    const out = frame.data;
    let center = 0, last = performance.now(), drawnAt = 0;
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function draw(){
      for (let k = 0; k < n; k++){
        const o = k * 4;
        if (!alpha[k]){ out[o + 3] = 0; continue; }
        let u = (lon0[k] + center) / (2 * Math.PI) + 0.5;
        u -= Math.floor(u);
        const t = (row[k] * W + Math.floor(u * W)) * 4;
        const s = shade[k], g = rim[k] * 70;
        out[o] = Math.min(255, tex[t] * s + g * 0.5);
        out[o + 1] = Math.min(255, tex[t + 1] * s + g * 0.9);
        out[o + 2] = Math.min(255, tex[t + 2] * s + g * 1.6);
        out[o + 3] = alpha[k];
      }
      ctx.putImageData(frame, 0, 0);
    }
    function tick(now){
      requestAnimationFrame(tick);
      if (document.hidden || now - drawnAt < 33) return;
      center -= (now - last) / 1000 * (2 * Math.PI / TURN_SECONDS);   // la Terre tourne vers l'est : la surface défile vers la droite
      last = now; drawnAt = now;
      draw();
    }
    draw();
    if (!calm) requestAnimationFrame(tick);
  };
  img.src = src;
}
const el = typeof document !== 'undefined' && document.querySelector('canvas.earth-spin');
if (el) startEarthSpin(el);
