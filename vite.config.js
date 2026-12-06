import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` produces one self-contained HTML file (all code, fonts and the reduced LiDAR scan inlined),
// so it opens by double-clicking, with no server and no internet connection.
// `npm run build:web` builds the public website into docs/ (served by GitHub Pages): the same single page without
// the LiDAR scan, plus a web app manifest, icons and a small service worker so it opens offline once visited.
export default defineConfig(({ mode }) => {
  const web = mode === 'web';
  return {
    base: './',
    // the full-size scan in public/ is for development only; the web build copies web/ (manifest, icons, worker)
    publicDir: web ? 'web' : false,
    plugins: [
      viteSingleFile(),
      { name: 'strip-pages-redirect', transformIndexHtml: (html) => html.replace(/\s*<!-- On GitHub Pages[^\n]*\n\s*<script data-pages-redirect>[\s\S]*?<\/script>/, '') },
      web && {
        name: 'web-head',
        transformIndexHtml: (html) => html.replace('</head>', `  <link rel="manifest" href="manifest.webmanifest" />
  <link rel="icon" href="icon-192.png" />
  <link rel="apple-touch-icon" href="icon-180.png" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-title" content="LNF Engine" />
  <script>if ('serviceWorker' in navigator && location.protocol === 'https:') addEventListener('load', () => navigator.serviceWorker.register('sw.js'));</script>
</head>`),
      },
    ].filter(Boolean),
    build: {
      outDir: web ? 'docs' : 'dist',
      emptyOutDir: true,
      assetsInlineLimit: 100_000_000,
      chunkSizeWarningLimit: 20_000,
      reportCompressedSize: false,
    },
    server: { host: '127.0.0.1' },
  };
});
