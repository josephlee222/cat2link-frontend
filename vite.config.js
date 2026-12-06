import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler', { target: '19' }]]
      }
    }),
    VitePWA({
      // New deploys activate on the next visit; no reload prompt needed for a portfolio.
      registerType: 'autoUpdate',
      // Registers the service worker from a deferred script after the page has loaded,
      // so it never competes with the first render.
      injectRegister: 'script-defer',
      manifest: {
        id: '/',
        name: 'Cat2.Link - Personal Portfolio',
        short_name: 'Cat2.Link',
        description: 'Welcome to my personal portfolio!',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#ffffff',
        theme_color: '#455A64',
        icons: [
          { src: '/icon.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache the app shell and the public pages only. Admin, profile and upload
        // chunks (and the libraries only they use) are left out so installing the
        // service worker doesn't download ~700 kB most visitors never need; they're
        // cached at runtime instead the first time they load.
        globPatterns: ['**/*.{js,css,html}', 'icon*.png', 'icon.ico', 'unknown.png'],
        globIgnores: [
          '**/AdminRoutes-*.js',
          '**/ProfileRoutes-*.js',
          '**/Test-*.js',
          '**/FilePondUploader-*.js',
          '**/filepond-*.{js,css}',
          '**/moment-*.js',
        ],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/api\//],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        // The API (VITE_API_URL) has no route here, so every API call, including
        // authenticated ones and project thumbnails, goes straight to the network
        // and keeps its own HTTP caching. Nothing from the API is ever served stale.
        runtimeCaching: [
          {
            // Hashed build files are immutable, so cache-first is always safe.
            urlPattern: ({ sameOrigin, url }) => sameOrigin && url.pathname.startsWith('/assets/'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'assets',
              expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            // Unhashed images in public/ (profile, backgrounds): show the cached copy
            // instantly, refresh it in the background.
            urlPattern: ({ sameOrigin, request }) => sameOrigin && request.destination === 'image',
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'images',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [200] },
            },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.googleapis.com',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'google-fonts-css' },
          },
          {
            urlPattern: ({ url }) => url.origin === 'https://fonts.gstatic.com',
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts',
              expiration: { maxEntries: 20, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  assetsInclude: ['**/*.gltf'],
  build: {
    rolldownOptions: {
      output: {
        // Vendor chunks for libraries every page needs, so they cache across deploys.
        // Page-specific libraries (FilePond, mui-markdown, x-data-grid) stay with the
        // lazy chunks that use them. Vite 8 replaces manualChunks with codeSplitting.
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/,
              priority: 30,
            },
            {
              name: 'vendor-mui',
              test: /node_modules[\\/](@mui[\\/](material|system|utils|styled-engine|private-theming|core-downloads-tracker|icons-material)|@emotion|@popperjs|react-transition-group|react-is|clsx|stylis|hoist-non-react-statics|@babel[\\/]runtime)[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
