import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// unkernel runs a real Linux kernel (WASM) in the browser. Worker/SMP mode needs
// a cross-origin isolated page, so we send COOP/COEP in dev + preview. Production
// hosting must send the same two headers (see docs/HOSTING.md).
const crossOriginIsolation = {
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Embedder-Policy': 'require-corp',
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The unkernel SDK ships a ~13 MB wasm referenced via import.meta.url; let Vite
  // emit it as an asset instead of trying to pre-bundle it with esbuild.
  optimizeDeps: { exclude: ['unkernel'] },
  worker: { format: 'es' },
  server: { headers: crossOriginIsolation },
  preview: { headers: crossOriginIsolation },
  build: { target: 'esnext' },
})
