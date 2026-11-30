import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The home page is the static home4/index.html: serve it at "/".
const serveHome = (server) => {
  server.middlewares.use((req, res, next) => {
    if (/^\/home4\/?(\?|$)/.test(req.url)) {
      res.writeHead(308, { Location: '/' })
      res.end()
      return
    }
    req.url = req.url.replace(/^\/(?=\?|$)/, '/home4/index.html')
    next()
  })
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    { name: 'serve-home', configureServer: serveHome, configurePreviewServer: serveHome },
  ],
  build: {
    rollupOptions: {
      input: { main: 'index.html', home: 'home4/index.html' },
    },
  },
})
