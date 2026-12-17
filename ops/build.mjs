import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
await rm('dist', {recursive:true, force:true});
await mkdir('dist');
for (const file of ['index.html','meridien','activation.html','recovery.html','src','icons','manifest.webmanifest','family']) { if (file==='family' && !existsSync('family')) continue; await cp(file, `dist/${file}`, {recursive:true}); }
console.log('Static production build: dist/');
const {checkProductionConnections}=await import('./check-connections.mjs');
await checkProductionConnections();
const {stageKalulu}=await import('./stage-kalulu.mjs');
await stageKalulu();
const {generateNarration}=await import('./generate-narration.mjs');
await generateNarration();
const {alignNarration}=await import('./align-narration.mjs');
await alignNarration();

const {probeProductionGrok}=await import('./grok-relay/probe.mjs');
await probeProductionGrok();
