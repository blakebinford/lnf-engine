import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `npm run build` produces one self-contained HTML file (all code, fonts and the reduced LiDAR scan inlined),
// so it opens by double-clicking, with no server and no internet connection.
export default defineConfig({
  base: './',
  publicDir: false, // the full-size scan in public/ is for development only; the build inlines the reduced copy
  plugins: [viteSingleFile()],
  build: {
    outDir: 'dist',
    assetsInlineLimit: 100_000_000,
    chunkSizeWarningLimit: 20_000,
    reportCompressedSize: false,
  },
  server: { host: '127.0.0.1' },
});
