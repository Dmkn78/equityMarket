import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode single` produces one self-contained index.html (JS + CSS inlined)
// that opens straight from disk: the "download and play offline" version.
export default defineConfig(({ mode }) => ({
  // Relative base so the build works from any sub-path (GitHub Pages, Vercel, a local file…).
  base: './',
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    // The whole question bank ships in the bundle (~190 kB gzipped): fine for a single-page game.
    chunkSizeWarningLimit: 1000,
  },
}))
