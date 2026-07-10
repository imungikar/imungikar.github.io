import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// If you deploy to https://<user>.github.io/<repo>/ set base to '/<repo>/'.
// If you deploy to a user/custom domain (root), leave base as '/'.
// For GitHub Pages project sites, change this to '/ishan-portfolio/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
  server: {
    // Polling-based file watching — reliable hot-reload on WSL2,
    // where native file events sometimes stop firing.
    watch: { usePolling: true, interval: 100 },
  },
})
