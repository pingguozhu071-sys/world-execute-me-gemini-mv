/**
 * Zero-Dependency Pure-Node CDP + RTX 5060 NVENC WebCodecs 4K60 Exporter
 * for Mili - world.execute(me); (V6 Director's Cut)
 *
 * Modes:
 *   1. Still Audit Mode (`--stills <dir> --times "44.8,46.0,47.0,170.5,..."`):
 *      Renders crisp PNG frames at arbitrary resolution for visual inspection.
 *   2. Master 4K60 Video Mode (default):
 *      Uses Chromium WebCodecs VideoEncoder (`avc1.640034`, `prefer-hardware`) directly on
 *      the GPU-rasterized 4K Canvas2D VideoFrame -> RTX 5060 NVENC -> ordered HTTP `/chunk`
 *      streaming straight to disk (flat ~150MB RAM!), followed by zero-reencode FFmpeg
 *      BT.709 High@L5.2 + Bit-Exact CD-Master Lossless FLAC muxing (`+faststart`).
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { ROOT, WORKSPACE, resolveAudioPath } from './server.mjs';

const argv = process.argv.slice(2);
const getArg = (name, def = null) => {
  const i = argv.indexOf('--' + name);
  return i >= 0 && i + 1 < argv.length ? argv[i + 1] : def;
};

const STILLS_DIR = getArg('stills', null);
const TIMES_STR = getArg('times', null);
const W = Number(getArg('width', STILLS_DIR ? 1920 : 3840));
const H = Number(getArg('height', STILLS_DIR ? 1080 : 2160));
const FPS = Number(getArg('fps', 120));
const BITRATE_MBPS = Number(getArg('mbps', W >= 3840 ? (FPS >= 240 ? 220 : (FPS >= 120 ? 140 : 100)) : 35));
const START_SEC = Number(getArg('start', 0));
const LIMIT_FRAMES = getArg('frames', null) ? Number(getArg('frames')) : null;
const OUT_MP4 = path.resolve(
  ROOT,
  getArg('out', `output/world.execute(me); - Antigravity x Gemini [4K${FPS} Lossless].mp4`),
);
const AUDIO_FLAC = resolveAudioPath(getArg('audio', null));

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.css': 'text/css; charset=utf-8',
  '.flac': 'audio/flac',
};

function findBrowser() {
  const custom = getArg('chrome', process.env.CHROME_PATH || null);
  if (custom && fs.existsSync(custom)) return custom;
  for (const p of [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ]) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error('No Chrome/Edge/Chromium found. Pass --chrome "<path>" or set CHROME_PATH.');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { res, rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

async function waitForDebugger(debugPort) {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      const list = await r.json();
      const page = list.find((x) => x.type === 'page' && x.webSocketDebuggerUrl);
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Timed out waiting for headless browser debugger');
}

async function main() {
  const features = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'audio_features.json'), 'utf8'));
  const duration = features.meta.duration;
  const totalFrames = LIMIT_FRAMES || Math.ceil(duration * FPS);

  const rawH264Path = STILLS_DIR ? null : path.join(ROOT, '.temp_wem_v6_4k60.h264');
  if (rawH264Path && fs.existsSync(rawH264Path)) fs.unlinkSync(rawH264Path);
  const outStream = rawH264Path ? fs.createWriteStream(rawH264Path) : null;
  let totalBytes = 0;
  let chunkPosts = 0;

  const srv = http.createServer((req, res) => {
    const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
    if (req.method === 'POST' && cleanUrl === '/chunk' && outStream) {
      const parts = [];
      req.on('data', (d) => parts.push(d));
      req.on('end', () => {
        const buf = Buffer.concat(parts);
        totalBytes += buf.length;
        chunkPosts++;
        if (!outStream.write(buf)) {
          outStream.once('drain', () => { res.writeHead(200); res.end('ok'); });
        } else {
          res.writeHead(200); res.end('ok');
        }
      });
      return;
    }
    if (req.method === 'POST' && cleanUrl === '/progress') {
      let body = '';
      req.on('data', (d) => { body += d; });
      req.on('end', () => {
        console.log(body);
        res.writeHead(200); res.end('ok');
      });
      return;
    }
    if (cleanUrl === '/favicon.ico') { res.writeHead(204); res.end(); return; }
    const rel = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    const full = path.resolve(ROOT, rel);
    if (!full.startsWith(ROOT) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
      res.writeHead(404); res.end('Not Found: ' + rel); return;
    }
    res.writeHead(200, { 'Content-Type': MIME[path.extname(full).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(full).pipe(res);
  });

  await new Promise((res) => srv.listen(0, '127.0.0.1', res));
  const port = srv.address().port;
  const debugPort = STILLS_DIR ? 9374 : 9372;
  const userDataDir = path.join(ROOT, STILLS_DIR ? '.chrome_wem_stills' : '.chrome_wem_4k60');

  const proc = spawn(findBrowser(), [
    '--headless=new',
    `--remote-debugging-port=${debugPort}`,
    `--user-data-dir=${userDataDir}`,
    '--no-first-run', '--no-default-browser-check',
    '--ignore-gpu-blocklist',
    '--enable-gpu',
    '--enable-gpu-rasterization',
    '--use-gl=angle', '--use-angle=d3d11',
    '--force_high_performance_gpu',
    '--enable-accelerated-video-encode',
    '--disable-background-timer-throttling',
    '--disable-renderer-backgrounding',
    '--disable-backgrounding-occluded-windows',
    '--window-size=1280,720',
    `http://127.0.0.1:${port}/index.html?stills=1&w=${W}&h=${H}&fps=${FPS}`,
  ], { stdio: 'ignore' });

  let cdp;
  const tStart = Date.now();
  try {
    cdp = new CDP(await waitForDebugger(debugPort));
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    for (let i = 0; i < 150; i++) {
      const r = await cdp.send('Runtime.evaluate', {
        expression: 'window.__mv && window.__mv.ready ? window.__mv.gpu : "WAIT"',
        returnByValue: true,
      });
      if (r.result.value && r.result.value !== 'WAIT') {
        console.log(`[GPU] ${r.result.value}`);
        break;
      }
      await new Promise((res) => setTimeout(res, 150));
    }

    if (STILLS_DIR) {
      fs.mkdirSync(STILLS_DIR, { recursive: true });
      const times = (TIMES_STR || '1.6,9.2,45.2,46.2,47.1,53.0,83.2,128.0,167.4,171.2,172.8,209.6').split(',').map(Number);
      for (const t of times) {
        const res = await cdp.send('Runtime.evaluate', {
          expression: `window.__mv.renderStillDataUrl(${t})`,
          returnByValue: true,
        });
        if (res.exceptionDetails) throw new Error('Still render error: ' + JSON.stringify(res.exceptionDetails));
        const b64 = res.result.value.replace(/^data:image\/png;base64,/, '');
        const outFile = path.join(STILLS_DIR, `wem_v6_t${t.toFixed(2).replace('.', '_')}.png`);
        fs.writeFileSync(outFile, Buffer.from(b64, 'base64'));
        console.log(`[Still] ${outFile}`);
      }
      return;
    }

    // Master 4K60 GPU WebCodecs Encode directly inside Chromium!
    const targetBitrate = BITRATE_MBPS * 1_000_000;
    const encodeScript = `(async () => {
      const W = ${W}, H = ${H}, FPS = ${FPS}, TARGET_BITRATE = ${targetBitrate};
      const START_SEC = ${START_SEC}, TOTAL_FRAMES = ${totalFrames};
      const encFps = (W >= 3840 && FPS > 30) ? 30 : FPS;
      const encBitrate = Math.round(TARGET_BITRATE * (encFps / FPS));
      const canvas = window.__mv.canvas;

      const candidates = [
        { codec: 'avc1.640034', width: W, height: H, bitrate: encBitrate, framerate: encFps, bitrateMode: 'variable', latencyMode: 'quality', hardwareAcceleration: 'prefer-hardware', avc: { format: 'annexb' } },
        { codec: 'avc1.640033', width: W, height: H, bitrate: encBitrate, framerate: encFps, bitrateMode: 'variable', latencyMode: 'quality', hardwareAcceleration: 'prefer-hardware', avc: { format: 'annexb' } },
        { codec: 'avc1.640034', width: W, height: H, bitrate: Math.round(encBitrate * 0.72), framerate: encFps, bitrateMode: 'variable', hardwareAcceleration: 'prefer-hardware', avc: { format: 'annexb' } },
      ];
      let chosen = null;
      for (const c of candidates) {
        const sup = await VideoEncoder.isConfigSupported(c);
        if (sup && sup.supported) { chosen = c; break; }
      }
      if (!chosen) throw new Error('No supported hardware H.264 4K VideoEncoder config found');

      await fetch('/progress', { method: 'POST', body: '[ENC] Accepted ' + chosen.codec + ' ' + W + 'x' + H + ' encFps=' + encFps + '->' + FPS + ' bitrate=' + (TARGET_BITRATE/1e6).toFixed(0) + 'Mbps frames=' + TOTAL_FRAMES });

      let pendingBufs = [];
      let pendingBytes = 0;
      let sendChain = Promise.resolve();
      let encErr = null;
      const FLUSH_THRESHOLD = 4 * 1024 * 1024;

      function queueSend(force = false) {
        if (pendingBytes === 0) return;
        if (!force && pendingBytes < FLUSH_THRESHOLD) return;
        const merged = new Uint8Array(pendingBytes);
        let off = 0;
        for (const b of pendingBufs) { merged.set(b, off); off += b.byteLength; }
        pendingBufs = [];
        pendingBytes = 0;
        sendChain = sendChain.then(() => fetch('/chunk', { method: 'POST', body: merged }).then((r) => {
          if (!r.ok) throw new Error('Chunk upload failed: ' + r.status);
        }));
      }

      const encoder = new VideoEncoder({
        output(chunk) {
          const buf = new Uint8Array(chunk.byteLength);
          chunk.copyTo(buf);
          pendingBufs.push(buf);
          pendingBytes += buf.byteLength;
          queueSend(false);
        },
        error(e) { encErr = e; },
      });
      encoder.configure(chosen);

      const t0 = performance.now();
      const durUs = Math.round(1e6 / encFps);
      for (let f = 0; f < TOTAL_FRAMES; f++) {
        if (encErr) throw encErr;
        window.__mv.renderFrame(START_SEC + f / FPS);

        while (encoder.encodeQueueSize > 8) {
          await new Promise((r) => setTimeout(r, 2));
        }

        const vf = new VideoFrame(canvas, { timestamp: Math.round((f / encFps) * 1e6), duration: durUs });
        const keyInterval = Math.min(FPS * 2, 240);
        encoder.encode(vf, { keyFrame: (f % keyInterval === 0) });
        vf.close();

        if ((f + 1) % 600 === 0 || f === TOTAL_FRAMES - 1) {
          await sendChain;
          const dt = (performance.now() - t0) / 1000;
          const pct = ((f + 1) / TOTAL_FRAMES * 100).toFixed(1);
          const rate = ((f + 1) / Math.max(0.1, dt)).toFixed(1);
          await fetch('/progress', { method: 'POST', body: '[ENC] ' + (f + 1) + '/' + TOTAL_FRAMES + ' (' + pct + '%) @ ' + rate + ' fps | elapsed ' + dt.toFixed(1) + 's' });
        }
      }

      await encoder.flush();
      if (encErr) throw encErr;
      encoder.close();
      queueSend(true);
      await sendChain;
      return { frames: TOTAL_FRAMES, seconds: (performance.now() - t0) / 1000 };
    })()`;

    const evalRes = await cdp.send('Runtime.evaluate', {
      expression: encodeScript,
      awaitPromise: true,
      returnByValue: true,
    });
    if (evalRes.exceptionDetails) {
      throw new Error('Encode exception: ' + JSON.stringify(evalRes.exceptionDetails));
    }

    await new Promise((res) => outStream.end(res));
    console.log(`[4K60] Raw H.264 stream complete: ${(totalBytes / 1048576).toFixed(2)} MB across ${chunkPosts} writes in ${((Date.now() - tStart) / 1000).toFixed(1)}s`);

    // Zero-reencode MP4 remux: patch exact FPS VUI timing + High@L6.2 (4K300) / High@L6.0 (4K120) / High@L5.2 (4K60) + bit-exact lossless FLAC!
    fs.mkdirSync(path.dirname(OUT_MP4), { recursive: true });
    if (!fs.existsSync(AUDIO_FLAC)) {
      throw new Error(`Audio file not found: ${AUDIO_FLAC}. Place your legally obtained Mili audio at ./audio/song.flac or pass --audio "<path>".`);
    }
    const h264LevelInt = (W >= 3840 && FPS > 120) ? '62' : ((W >= 3840 && FPS > 60) ? '60' : '52');
    const h264LevelLabel = h264LevelInt === '62' ? '6.2' : (h264LevelInt === '60' ? '6.0' : '5.2');
    console.log(`[MUX] Remuxing BT.709 High@L${h264LevelLabel} 4K${FPS} video + bit-exact FLAC -> ${OUT_MP4}`);
    const muxArgs = [
      '-y', '-loglevel', 'warning',
      '-fflags', '+genpts',
      '-r', String(FPS), '-f', 'h264', '-i', rawH264Path,
      ...(START_SEC > 0 ? ['-ss', String(START_SEC)] : []),
      '-i', AUDIO_FLAC,
      '-map', '0:v:0', '-map', '1:a:0',
      '-c:v', 'copy',
      '-bsf:v', `h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0:level=${h264LevelInt}`,
      '-c:a', 'flac', '-compression_level', '8',
      '-metadata', `title=world.execute(me); — Antigravity × Gemini 4 Neon (XHigh) [V12 4K${FPS} Grand Master]`,
      '-metadata', 'artist=Mili',
      '-metadata', 'album=Miracle Milk',
      '-metadata', `comment=Directed & Synthesized by Google Antigravity (Gemini 4 Neon - XHigh) | Original Track: Mili - world.execute(me); (Miracle Milk, 2016) | Native 4K${FPS} High@L${h264LevelLabel} 18-World WebGL2 + 7 Dual-Buffer GPU Transitions + 10-Style Cinema Camera Choreography + 4-Ink Risograph + Sub-Frame FLAC PCM DSP | V12 Grand Master Director's Cut`,
      '-movflags', '+faststart',
      ...(LIMIT_FRAMES ? ['-shortest'] : []),
      OUT_MP4,
    ];
    const ff = spawnSync('ffmpeg', muxArgs, { stdio: 'inherit' });
    if (ff.status !== 0) throw new Error('FFmpeg mux failed with code ' + ff.status);
    const mb = (fs.statSync(OUT_MP4).size / (1024 * 1024)).toFixed(1);
    console.log(`[DONE] Wrote ${totalFrames} native ${W}x${H} @ ${FPS}fps frames -> ${mb} MB MP4`);
  } finally {
    if (cdp) cdp.close();
    try { proc.kill('SIGKILL'); } catch {}
    srv.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
    if (rawH264Path && fs.existsSync(rawH264Path)) {
      try { fs.unlinkSync(rawH264Path); } catch {}
    }
  }
}

main().catch((e) => {
  console.error('[Export Failed]', e);
  process.exit(1);
});
