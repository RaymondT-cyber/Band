import { defineConfig } from 'vite'

export default defineConfig({
  root: '.',
  publicDir: 'public',
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: true,
    rollupOptions: {
      input: {
        main: 'index.html',
        'band-staff': 'band-staff.html',
        awards: 'awards.html',
        history: 'history.html',
        gallery: 'gallery.html',
        concert: 'concert.html',
        'winter-guard': 'winter-guard.html',
        'winter-percussion': 'winter-percussion.html',
        volunteer: 'volunteer.html'
      }
    }
  }
})