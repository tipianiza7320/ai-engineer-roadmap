/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

// Relative base + hash routing: the build runs from any static host path,
// from `vite preview`, and offline. See docs/system-design.md §3.
export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'AI Engineer Roadmap 2026',
        short_name: 'AI Roadmap',
        description: 'A personal, zero-dollar study notebook for becoming an AI engineer.',
        theme_color: '#EDF1E4',
        background_color: '#EDF1E4',
        display: 'standalone',
        start_url: './',
        scope: './',
        icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
      },
      workbox: {
        // Default precache is js/css/html only; fonts must be listed to work offline.
        globPatterns: ['**/*.{js,css,html,svg,woff2}'],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    // The default forks pool times out on this Windows machine; threads is stable.
    pool: 'threads',
    // One file at a time: on the owner's Windows machine, three workers starting together
    // can each exceed Vitest's 60s start timeout under load. Three small files lose little.
    fileParallelism: false,
    setupFiles: './vitest.setup.ts',
    css: { modules: { classNameStrategy: 'non-scoped' } },
  },
})
