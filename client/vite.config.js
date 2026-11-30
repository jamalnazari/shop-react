import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

const BASE_PATH = '/shop-react/'
const API_TARGET = process.env.API_PROXY_TARGET || 'http://127.0.0.1:3001'

function redirectRootToBasePlugin() {
  const redirectMiddleware = (req, res, next) => {
    if (req.url === '/') {
      res.writeHead(302, { Location: BASE_PATH })
      res.end()
      return
    }
    next()
  }

  return {
    name: 'redirect-root-to-base',
    configureServer(server) {
      server.middlewares.use(redirectMiddleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(redirectMiddleware)
    },
  }
}

const apiProxy = {
  '/api': {
    target: API_TARGET,
    changeOrigin: true,
    rewrite: (p) => p.replace(/^\/api/, ''),
  },
}

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), redirectRootToBasePlugin()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: true,
    proxy: apiProxy,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
    proxy: apiProxy,
  },
})
