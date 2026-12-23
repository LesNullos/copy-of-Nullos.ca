import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, type Plugin } from 'vite'

/** games/ is an exact copy that we don't edit, so its text about the jackpot is replaced while building. */
const JACKPOT_BEFORE = 'Pour your daily pint in Split the G to win it. At midnight, the 3 closest pours share it. Every slot spin and Plinko ball adds to it.'
const JACKPOT_NOW = 'Drink your daily pint in Split the G to win it. At midnight, the 3 closest share it. Every game you play adds to it.'
const jackpotText: Plugin = {
  name: 'jackpot-text',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('games/shared/GameHeader.vue')) return
    if (!code.includes(JACKPOT_BEFORE)) throw new Error('The jackpot text in GameHeader.vue changed: update vite.config.ts.')
    return code.replace(JACKPOT_BEFORE, JACKPOT_NOW)
  },
}

// `npm run build` makes two files: what the browser loads, and what server.mjs runs. Both are committed, so that `npm start`
// works without installing anything.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [jackpotText, vue(), tailwindcss()],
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
