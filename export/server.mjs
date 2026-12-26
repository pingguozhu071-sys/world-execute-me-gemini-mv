/**
 * Lightweight zero-dependency static HTTP server for live browser preview
 * and headless GPU 4K60 frame export.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..');
export const WORKSPACE = [ROOT, path.join(ROOT, 'audio'), path.resolve(ROOT, '..')].find((d) =>
  fs.existsSync(path.join(d, 'Mili - world.execute (me) ;.flac'))
  || fs.existsSync(path.join(d, 'song.flac'))
  || fs.existsSync(path.join(d, 'song.mp3')),
) || ROOT;

export function resolveAudioPath(customPath = null) {
  if (customPath && fs.existsSync(customPath)) return path.resolve(customPath);
  for (const dir of [path.join(ROOT, 'audio'), ROOT, path.resolve(ROOT, '..')]) {
    for (const name of ['Mili - world.execute (me) ;.flac', 'song.flac', 'song.wav', 'song.mp3']) {
      const p = path.join(dir, name);
      if (fs.existsSync(p)) return p;
    }
  }
  return path.join(ROOT, 'audio', 'song.flac');
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.mjs':  'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg':  'image/svg+xml',
  '.css':  'text/css; charset=utf-8',
  '.flac': 'audio/flac',
};

export function startServer(port = 0) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      if (urlPath === '/favicon.ico') { res.writeHead(204); res.end(); return; }
      if (urlPath === '/audio/master.flac') {
        const audioFile = resolveAudioPath();
        if (!fs.existsSync(audioFile)) {
          res.writeHead(404); res.end('Audio not found — place your legally obtained FLAC/MP3 in ./audio/song.flac'); return;
        }
        const stat = fs.statSync(audioFile);
        res.writeHead(200, { 'Content-Type': 'audio/flac', 'Content-Length': stat.size });
        fs.createReadStream(audioFile).pipe(res);
        return;
      }

      const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
      const fullPath = path.resolve(ROOT, rel);
      if (!fullPath.startsWith(ROOT) || !fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404); res.end(`Not found: ${rel}`); return;
      }
      const ext = path.extname(fullPath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Cache-Control': 'no-store',
      });
      fs.createReadStream(fullPath).pipe(res);
    });

    server.on('error', reject);
    server.listen(port, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

// Run standalone preview server when invoked directly (`npm run preview`)
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer(5174).then(({ url }) => {
    console.log(`[Preview] Open ${url} in your browser to scrub & watch live!`);
  });
}
