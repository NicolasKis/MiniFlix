import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Every MiniFlix app lives under /miniflix/<app> on the server. Tailscale strips this prefix
// before the request reaches PocketBase, so the server itself still serves from /.
const BASE_PATH = '/miniflix/sacred-timeline/'

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), tailwindcss()],
  // In development, PocketBase runs separately on 8090 and is reached through the same prefix.
  server: {
    proxy: {
      [`${BASE_PATH}api`]: { target: 'http://127.0.0.1:8090', rewrite: path => path.slice(BASE_PATH.length - 1) },
    },
  },
})
