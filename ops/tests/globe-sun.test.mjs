import test from 'node:test';
import assert from 'node:assert/strict';
import { sunPosition } from '../../meridien/sun.js';
const deg = (r) => r * 180 / Math.PI;
test('solstice de juin : soleil au zénith du tropique du Cancer, près de Greenwich à midi UTC', () => {
  const s = sunPosition(Date.parse('2026-06-21T12:00:00Z'));
  assert.ok(Math.abs(deg(s.dec) - 23.44) < 0.1);
  assert.ok(Math.abs(deg(s.lon)) < 2);
});
test('solstice de décembre : déclinaison négative; le soleil avance vers l’ouest de 15° par heure', () => {
  const a = sunPosition(Date.parse('2026-12-21T12:00:00Z'));
  const b = sunPosition(Date.parse('2026-12-21T13:00:00Z'));
  assert.ok(Math.abs(deg(a.dec) + 23.44) < 0.1);
  assert.ok(Math.abs(deg(a.lon - b.lon) - 15) < 0.1);
});
test('le vecteur du soleil est unitaire et suit la convention du globe (z = -cos φ sin λ)', () => {
  const s = sunPosition(Date.parse('2026-12-18T03:00:00Z'));
  assert.ok(Math.abs(Math.hypot(...s.vec) - 1) < 1e-9);
  assert.ok(Math.abs(s.vec[2] + Math.cos(s.dec) * Math.sin(s.lon)) < 1e-12);
});
