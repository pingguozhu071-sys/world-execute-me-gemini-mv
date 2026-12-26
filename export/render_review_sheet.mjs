/**
 * Renders 40 numbered high-resolution key storyboard frames (960x540 each)
 * from the live V3 GPU engine into mv_v2/storyboard_review/frames/ so the user
 * can review every single scene by shot number (#01-#40) before final 4K60 render!
 */
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { ROOT, startServer } from './server.mjs';

const SHOTS = [
  { id: 1,  t: 1.4,   label: 'Power Line' },
  { id: 2,  t: 3.4,   label: 'PROTECTION' },
  { id: 3,  t: 5.8,   label: 'Object Creation' },
  { id: 4,  t: 8.8,   label: 'Parameters' },
  { id: 5,  t: 13.0,  label: 'New World' },
  { id: 6,  t: 14.8,  label: 'SIMULATION' },
  { id: 7,  t: 17.8,  label: 'Title Poster' },
  { id: 8,  t: 22.8,  label: 'Zero-G Drift' },
  { id: 9,  t: 27.5,  label: 'Cream Triptych' },
  { id: 10, t: 31.5,  label: '4D Tesseract' },
  { id: 11, t: 33.0,  label: 'DIMENSION' },
  { id: 12, t: 35.5,  label: 'CIRCUMFERENCE' },
  { id: 13, t: 39.0,  label: 'Sine / Tangents' },
  { id: 14, t: 42.5,  label: 'Asymptote Lim' },
  { id: 15, t: 46.4,  label: 'AC to DC' },
  { id: 16, t: 50.2,  label: 'So Dizzy Vortex' },
  { id: 17, t: 53.5,  label: 'AD to BC Epoch' },
  { id: 18, t: 58.2,  label: 'Unite Hands' },
  { id: 19, t: 61.0,  label: 'STIMULATIONS' },
  { id: 20, t: 64.8,  label: 'SATISFACTION' },
  { id: 21, t: 68.5,  label: 'Run Execution' },
  { id: 22, t: 72.2,  label: 'Prism Cage' },
  { id: 23, t: 76.2,  label: 'Eggplant Slice' },
  { id: 24, t: 79.8,  label: 'Tomato Slice' },
  { id: 25, t: 83.2,  label: 'Tabby Cat Purr' },
  { id: 26, t: 87.4,  label: 'God Apotheosis' },
  { id: 27, t: 90.4,  label: 'Gender F to M' },
  { id: 28, t: 93.8,  label: 'AM to PM Eclipse' },
  { id: 29, t: 97.5,  label: 'Role S to M' },
  { id: 30, t: 101.5, label: '12-Fold Trance' },
  { id: 31, t: 108.0, label: 'Vibrations' },
  { id: 32, t: 113.0, label: 'Left: Letterbox' },
  { id: 33, t: 114.8, label: 'Left: Planet Rim' },
  { id: 34, t: 121.2, label: 'FRAGMENTS ASCII' },
  { id: 35, t: 125.2, label: 'DISHEARTENED' },
  { id: 36, t: 129.0, label: 'Crimson Breach' },
  { id: 37, t: 137.0, label: 'Slash Montage' },
  { id: 38, t: 141.5, label: 'Singularity BH' },
  { id: 39, t: 151.0, label: 'EXECUTION x12' },
  { id: 40, t: 160.0, label: '6-Lang Count' },
  { id: 41, t: 164.2, label: 'Climax Splash 1' },
  { id: 42, t: 167.4, label: 'Iconic Eye 4K' },
  { id: 43, t: 171.5, label: 'Climax Hands' },
  { id: 44, t: 175.5, label: '3D Portal Tunnel' },
  { id: 45, t: 182.8, label: 'Orbital Q&A' },
  { id: 46, t: 186.8, label: '3D Heart + ECG' },
  { id: 47, t: 189.1, label: 'Free Sky Stars' },
  { id: 48, t: 190.6, label: 'Trapped Glass' },
  { id: 49, t: 195.0, label: 'LO-O-OVE Soul' },
  { id: 50, t: 202.0, label: 'Miracle Milk' },
  { id: 51, t: 206.5, label: 'CRT Collapse' },
  { id: 52, t: 209.2, label: 'Star Epilogue' },
];

function findBrowser() {
  for (const p of [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  ]) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No browser found');
}

async function main() {
  const outDir = path.join(ROOT, 'storyboard_review', 'frames');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(ROOT, 'storyboard_review', 'shots.json'), JSON.stringify(SHOTS, null, 2));

  const { server, url } = await startServer(0);
  // Minimal dummy WS upgrade so export=1 boots cleanly without errors
  server.on('upgrade', (req, socket) => {
    const crypto = require('node:crypto');
    socket.destroy();
  });

  const browser = await chromium.launch({
    executablePath: findBrowser(),
    headless: true,
    args: ['--ignore-gpu-blocklist', '--enable-gpu', '--enable-gpu-rasterization', '--use-gl=angle', '--use-angle=d3d11', '--force_high_performance_gpu'],
  });
  try {
    const page = await browser.newPage({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 });
    await page.goto(`${url.replace('127.0.0.1', 'localhost')}/?w=960&h=540`, { waitUntil: 'domcontentloaded' });
    // Wait until audio_features & assets finish loading (preview mode draws frame 0)
    await page.waitForTimeout(1800);
    // Expose render helper via module or simply use export.mjs? Wait — main.js exposes window.__mv ONLY in export=1!
  } finally {
    await browser.close();
    server.close();
  }
}
main();
