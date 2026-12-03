import { readFile } from 'node:fs/promises';
import { defineConfig } from 'vite';

function portfolioDevServer() {
  return {
    name: 'portfolio-dev-pages',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const path = new URL(req.url, 'http://localhost').pathname;
          if (/^\/cv\/Houssam_Mikh_(EN|FR)\.pdf$/.test(path)) {
            req.url = '/assets' + path;
            return next();
          }
          if (!['GET', 'HEAD'].includes(req.method) || path.startsWith('/@') ||
              path.startsWith('/__') || /\.[^/]+$/.test(path)) return next();

          const { renderRoute } = await server.ssrLoadModule('/src/site.mjs');
          const route = path.endsWith('/') ? path : path + '/';
          const html = renderRoute(route);
          const document = html ?? await readFile(new URL('./404.html', import.meta.url), 'utf8');
          const result = await server.transformIndexHtml(path, document);
          res.writeHead(html ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' });
          res.end(req.method === 'HEAD' ? undefined : result);
        } catch (error) {
          next(error);
        }
      });
    },
    handleHotUpdate({ file, server }) {
      // React runs on the server. Reload the document to pick up its new HTML.
      if (/[/\\]src[/\\].+\.(mjs|jsx)$/.test(file)) {
        server.ws.send({ type: 'full-reload' });
      }
    }
  };
}

export default defineConfig({
  appType: 'mpa',
  publicDir: false,
  server: { host: '127.0.0.1' },
  plugins: [portfolioDevServer()],
  build: {
    ssr: 'src/site.mjs',
    outDir: '.vite-build',
    emptyOutDir: false,
    rolldownOptions: { output: { entryFileNames: 'site.mjs' } }
  }
});
