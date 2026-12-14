import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import { fileURLToPath } from 'node:url'
import { existsSync, readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { apiMiddleware } from './scripts/api-dev.mjs'

// Makes /api work in `npm run dev` and `npm run preview`, using .env.local.
const localApi = () => {
  const add = (server) => {
    // Read the file afresh on every restart. Vite's loadEnv would keep an older, empty value
    // that is already in process.env.
    const file = new URL('./.env.local', import.meta.url)
    const env = existsSync(file) ? parseEnv(readFileSync(file, 'utf8')) : {}
    for (const key of ['MONGODB_URI', 'ADMIN_PASSWORD']) {
      if (env[key]) process.env[key] = env[key]
    }
    server.middlewares.use(apiMiddleware(fileURLToPath(new URL('./api', import.meta.url))))
  }
  return { name: 'local-api', configureServer: add, configurePreviewServer: add }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApi()],
})
