import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg', 'apple-touch-icon.png', 'audio/phrases/*.mp3'],
      manifest: {
        name: 'Flip-Boo · 幼儿园到高中英语分级学',
        short_name: 'Flip-Boo',
        description: '从幼儿园图文翻牌到中小学新课标英语分级学习 PWA',
        theme_color: '#fffbeb',
        background_color: '#fffbeb',
        display: 'standalone',
        orientation: 'any',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // Precache app shell + Kindergarten audio; K12 units & audio cache on demand
        globPatterns: [
          '**/*.{js,css,html,svg,png}',
          'audio/prek/*.mp3',
          'audio/prek-zh/*.mp3',
          'audio/phrases/*.mp3',
          'vocab/catalog.json',
        ],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\/vocab\/units\/.*\.json$/,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'vocab-units-cache',
              expiration: {
                maxEntries: 200,
                maxAgeSeconds: 60 * 60 * 24 * 90,
              },
            },
          },
          {
            urlPattern: /\/audio\/k12(?:-zh)?\/.*\.mp3$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'k12-audio-cache',
              expiration: {
                maxEntries: 4000,
                maxAgeSeconds: 60 * 60 * 24 * 180,
              },
            },
          },
        ],
      },
    }),
  ],
});
