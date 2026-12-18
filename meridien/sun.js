// Position du soleil (précision d'environ 0,1°) selon la date et l'heure UTC.
const D2R = Math.PI / 180;
export function sunPosition(ms){
  const d = ms / 86400000 - 10957.5;                       // jours depuis J2000
  const g = (357.529 + 0.98560028 * d) * D2R;
  const q = 280.459 + 0.98564736 * d;
  const lam = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * D2R;
  const eps = (23.439 - 0.00000036 * d) * D2R;
  const dec = Math.asin(Math.sin(eps) * Math.sin(lam));
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam));
  const gmst = (280.46061837 + 360.98564736629 * d) * D2R;
  let lon = ra - gmst;
  lon = lon - 2 * Math.PI * Math.floor((lon + Math.PI) / (2 * Math.PI));
  return { dec, lon, vec: [Math.cos(dec) * Math.cos(lon), Math.sin(dec), -Math.cos(dec) * Math.sin(lon)] };
}
