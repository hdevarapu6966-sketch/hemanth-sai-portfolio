import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { readFile, writeFile } from 'node:fs/promises'
process.env.NODE_ENV = 'production'
const { createElement } = await import('react')
const { renderToString } = await import('react-dom/server')

// Compile the same component tree for build-time rendering only.
await build({
  configFile: false,
  plugins: [react()],
  publicDir: false,
  logLevel: 'warn',
  build: {
    ssr: 'src/App.tsx',
    outDir: 'node_modules/.vite/portfolio-ssr',
    emptyOutDir: false,
    rolldownOptions: { output: { entryFileNames: 'app.mjs' } }
  }
})
const { default: App } = await import('../node_modules/.vite/portfolio-ssr/app.mjs')
const markup = renderToString(createElement(App))
const path = 'dist/index.html'
const html = await readFile(path, 'utf8')
const root = '<div id="root"></div>'
if (!html.includes(root) || !markup.includes('<h1')) throw new Error('Missing application root or headline')
await writeFile(path, html.replace(root, () => '<div id="root">' + markup + '</div>'))
