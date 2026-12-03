import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, isAbsolute, extname, sep, resolve } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), 'dist');
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.pdf':'application/pdf', '.txt':'text/plain', '.xml':'application/xml' };
const server = createServer(async (req,res) => {
  res.setHeader('X-Robots-Tag','noindex');
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const target = resolve(root, '.' + (pathname.endsWith('/') ? pathname+'index.html' : pathname));
    const within = relative(root,target);
    if (isAbsolute(within) || within==='..' || within.startsWith('..'+sep)) throw new Error('Outside preview');
    const data = await readFile(target);
    res.writeHead(200, {'Content-Type':types[extname(target)] || 'application/octet-stream', 'Cache-Control':'no-cache'});
    res.end(data);
  } catch {
    res.writeHead(404, {'Content-Type':'text/html; charset=utf-8'});
    res.end(await readFile(join(root,'404.html')));
  }
});
server.listen(Number(process.env.PORT || 4173),'127.0.0.1',()=>console.log('Portfolio preview at http://127.0.0.1:'+server.address().port+'/'));

