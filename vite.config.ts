import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// `npm run build` makes two files: what the browser loads, and what server.mjs runs. Both are committed, so that `npm start`
// works without installing anything.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue(), tailwindcss()],
  publicDir: false,
  define: isSsrBuild ? {} : { 'process.env.NODE_ENV': '"production"' },
  build: isSsrBuild
    ? {
        outDir: 'new-games/built',
        // Leaves out `vue`, which the server never uses: `npm start` must work without it
        rollupOptions: { output: { entryFileNames: 'server.mjs' }, treeshake: { moduleSideEffects: false } },
      }
    : {
        lib: { entry: 'new-games/main.ts', formats: ['es'], fileName: () => 'app.js' },
        outDir: 'public/new-games',
        emptyOutDir: false,
      },
}))
