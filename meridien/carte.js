// Vue « rues » : carte satellite (ou plan) qu'on déplace et qu'on agrandit jusqu'aux maisons.
// Sert à regarder de près le lieu choisi sur le globe. Images tierces : voir CALQUES (crédits affichés).
const TILE = 256;
const CALQUES = {
  satellite: {
    url: (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`,
    max: 18,
    credit: "Images : Esri, Maxar, Earthstar Geographics",
  },
  plan: {
    url: (z, x, y) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/${z}/${y}/${x}`,
    max: 19,
    credit: "Plan : Esri, HERE, Garmin, © contributeurs d'OpenStreetMap",
  },

};
const ZMIN = 5, ZMAX = 19;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function createMap(canvas, hooks){
  const ctx = canvas.getContext("2d");
  const cache = new Map();            // url -> { img, ok }
  let open = false, dirty = true;
  let layer = "satellite";
  let mx = 0.5, my = 0.5, z = 10;     // centre en coordonnées Mercator normalisées (0..1) et zoom fractionnaire
  let night = 0;                      // 0 = plein jour, 1 = nuit
  let overlay = null;                 // dessin supplémentaire (ex. carte des nations)
  const pointers = new Map();
  let gesture = null;

  const world = () => TILE * Math.pow(2, z);
  const toMx = (lon) => (lon + 180) / 360;
  const toMy = (lat) => {
    const s = Math.sin(clamp(lat, -85, 85) * Math.PI / 180);
    return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
  };
  function center(){
    const lon = mx * 360 - 180;
    const lat = Math.atan(Math.sinh(Math.PI * (1 - 2 * my))) * 180 / Math.PI;
    return { lat, lon };
  }
  function resize(){
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h){ canvas.width = w; canvas.height = h; }
    dirty = true;
  }
  function tile(cal, tz, x, y){
    const n = 1 << tz;
    x = ((x % n) + n) % n;
    if (y < 0 || y >= n) return null;
    const url = CALQUES[cal].url(tz, x, y);
    let t = cache.get(url);
    if (!t){
      const img = new Image();
      t = { img, ok: false, bad: false };
      img.onload = () => { t.ok = true; dirty = true; };
      img.onerror = () => { t.bad = true; };
      img.referrerPolicy = "no-referrer";
      img.src = url;
      cache.set(url, t);
      if (cache.size > 400){ cache.delete(cache.keys().next().value); }
    } else { cache.delete(url); cache.set(url, t); }
    return t;
  }
  function render(){
    resize();
    const dpr = canvas.width / canvas.clientWidth;
    const W = canvas.clientWidth, H = canvas.clientHeight;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = "#0b1620";
    ctx.fillRect(0, 0, W, H);
    const cfg = CALQUES[layer];
    const tz = clamp(Math.floor(z + (dpr > 1 ? 1 : 0)), 0, cfg.max);
    const size = world() / Math.pow(2, tz);       // taille d'une tuile à l'écran (px CSS)
    const left = mx * world() - W / 2, top = my * world() - H / 2;
    const x0 = Math.floor(left / size), x1 = Math.floor((left + W) / size);
    const y0 = Math.floor(top / size), y1 = Math.floor((top + H) / size);
    for (let ty = y0; ty <= y1; ty++){
      for (let tx = x0; tx <= x1; tx++){
        const dx = tx * size - left, dy = ty * size - top;
        const t = tile(layer, tz, tx, ty);
        if (!t) continue;
        if (t.ok){ ctx.drawImage(t.img, dx, dy, size + 0.6, size + 0.6); continue; }
        // En attendant : le morceau correspondant d'une tuile plus large déjà chargée.
        for (let up = 1; up <= 4 && tz - up >= 0; up++){
          const n = 1 << (tz - up);
          const pxn = Math.floor(tx / Math.pow(2, up)), pyn = Math.floor(ty / Math.pow(2, up));
          if (pyn < 0 || pyn >= n) break;
          const url = CALQUES[layer].url(tz - up, ((pxn % n) + n) % n, pyn);
          const p = cache.get(url);
          if (p && p.ok){
            const f = Math.pow(2, up), sx = (tx - pxn * f) * (TILE / f), sy = (ty - pyn * f) * (TILE / f);
            ctx.drawImage(p.img, sx, sy, TILE / f, TILE / f, dx, dy, size + 0.6, size + 0.6);
            break;
          }
        }
      }
    }
    if (overlay){
      const px = (lat, lon) => ({ x: (toMx(lon) - mx) * world() + W / 2, y: (toMy(lat) - my) * world() + H / 2 });
      const c = center();
      const pxParKm = Math.pow(2, z) * 1000 / (156543.03 * Math.cos(c.lat * Math.PI / 180));
      overlay(ctx, { W, H, proj: px, pxParKm });
    }
    if (night > 0.01){
      ctx.fillStyle = `rgba(4, 8, 36, ${0.74 * night})`;
      ctx.fillRect(0, 0, W, H);
    }
    // repère du lieu au centre (sauf sur la carte des nations)
    if (!overlay){
    ctx.strokeStyle = "rgba(244, 201, 93, 0.95)";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(W / 2, H / 2, 9, 0, Math.PI * 2); ctx.stroke();
    }
    dirty = false;
  }
  function loop(){
    if (!open) return;
    if (dirty) render();
    requestAnimationFrame(loop);
  }
  function setZoomAt(nz, px, py){
    nz = clamp(nz, ZMIN, ZMAX);
    // garde sous le doigt le point (px, py)
    const W = canvas.clientWidth, H = canvas.clientHeight;
    const w0 = world();
    const wx = mx + (px - W / 2) / w0, wy = my + (py - H / 2) / w0;
    z = nz;
    const w1 = world();
    mx = wx - (px - W / 2) / w1;
    my = clamp(wy - (py - H / 2) / w1, 0, 1);
    dirty = true;
    if (z <= ZMIN + 0.05 && hooks.onZoomOutMax) hooks.onZoomOutMax();
  }
  const span = () => { const [p, q] = [...pointers.values()]; return Math.hypot(p.x - q.x, p.y - q.y); };
  canvas.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    canvas.setPointerCapture(e.pointerId);
    gesture = pointers.size === 2 ? { pinch: span(), z } : { x: e.clientX, y: e.clientY, mx, my };
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!pointers.has(e.pointerId) || !gesture) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size >= 2 && gesture.pinch){
      const [p, q] = [...pointers.values()];
      setZoomAt(gesture.z + Math.log2(span() / gesture.pinch), (p.x + q.x) / 2, (p.y + q.y) / 2);
      return;
    }
    const w = world();
    mx = gesture.mx - (e.clientX - gesture.x) / w;
    my = clamp(gesture.my - (e.clientY - gesture.y) / w, 0, 1);
    dirty = true;
  });
  const release = (e) => {
    pointers.delete(e.pointerId);
    const left = [...pointers.values()][0];
    gesture = left ? { x: left.x, y: left.y, mx, my } : null;
  };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  window.addEventListener("resize", () => { if (open) dirty = true; });

  return {
    get isOpen(){ return open; },
    get layer(){ return layer; },
    credit: () => CALQUES[layer].credit,
    open(lat, lon, zoom){
      mx = toMx(lon); my = toMy(lat); z = clamp(zoom, ZMIN, ZMAX);
      open = true; dirty = true; canvas.hidden = false;
      requestAnimationFrame(loop);
    },
    close(){ open = false; canvas.hidden = true; return center(); },
    center,
    zoomBy(factor){ setZoomAt(z + Math.log2(factor), canvas.clientWidth / 2, canvas.clientHeight / 2); },
    zoomWheel(deltaY, px, py){ setZoomAt(z - deltaY * 0.0015 / Math.LN2, px, py); },
    panBy(dx, dy){ mx -= dx / world(); my = clamp(my - dy / world(), 0, 1); dirty = true; },
    setOverlay(fn){ overlay = fn; dirty = true; },
    redraw(){ dirty = true; },
    setLayer(name){ if (CALQUES[name]){ layer = name; dirty = true; } },
    setNight(v){ const k = clamp(v, 0, 1); if (Math.abs(k - night) > 0.005){ night = k; dirty = true; } },
    get zoom(){ return z; },
    get atMaxZoom(){ return z >= ZMAX - 0.01; },
  };
}
