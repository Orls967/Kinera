import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', 'VITE_');
  const base =
    env.VITE_BASE_PATH || (mode === 'production' ? '/Kinera/' : '/');

  return {
    base,
    plugins: [
      react(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: ['favicon.svg', 'favicon.ico', 'apple-touch-icon.png', '404.html'],
        workbox: {
          // Tier 0 only: the app shell plus the small assets every page needs.
          // Everything else under assets/ is cached on first use (see
          // assets/tokens/pwa-precache-tiers.json and the offline packs in Resources).
          globPatterns: [
            '*.{html,js,css,wasm,svg,ico,png}',
            'assets/*.{js,css,wasm,woff2,json}',
            'fonts/*.woff2',
            'icons/*.{svg,png}',
            'assets/tokens/*.json',
            'assets/ui/icons/**/*.svg',
            'assets/ui/states/*.svg',
            'assets/ui/cursors/*.svg',
            'assets/models/lod2/assemblies/*.low.glb',
            'assets/models/lod2/shells/*.low.glb',
            'assets/models/lod2/components/**/*.glb',
          ],
          maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          navigateFallback: 'index.html',
          runtimeCaching: [
            {
              urlPattern: /\/(assets|og)\/.+\.(glb|webp|png|svg|json|hdr|cube|csv|ogg|mp3|wav|vert|frag)$/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'kinera-assets-v1',
                expiration: { maxEntries: 4000, purgeOnQuotaError: true },
                cacheableResponse: { statuses: [200] },
                rangeRequests: true,
              },
            },
          ],
        },
        manifest: {
          name: 'KINERA — Automotive Powertrain & Vehicle Dynamics Explorer',
          short_name: 'KINERA',
          description:
            'Explore the Mechanics. Understand the Motion. Interactive 3D automotive powertrain and vehicle dynamics engineering laboratory.',
          theme_color: '#0E1116',
          background_color: '#0E1116',
          display: 'standalone',
          start_url: './',
          scope: './',
          categories: ['education', 'utilities'],
          icons: [
            { src: 'icons/pwa-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
            { src: 'icons/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
            {
              src: 'icons/pwa-maskable-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: 'icons/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
            { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          ],
          shortcuts: [
            { name: 'Vehicle Anatomy', url: './#/anatomy', icon: 'shortcut-anatomy-96.png' },
            { name: 'Powertrain Journey', url: './#/journey', icon: 'shortcut-journey-96.png' },
            { name: 'Engineering Simulator', url: './#/simulator', icon: 'shortcut-simulator-96.png' },
          ].map(({ name, url, icon }) => ({
            name,
            url,
            icons: [{ src: `icons/${icon}`, sizes: '96x96', type: 'image/png' }],
          })),
          screenshots: ['overview', 'anatomy', 'journey', 'simulator']
            .map((page) => ({
              src: `og/pwa-screenshot-desktop-${page}.png`,
              sizes: '1280x720',
              type: 'image/png',
              form_factor: 'wide' as const,
              label: `KINERA ${page} on desktop`,
            }))
            .concat(
              ['overview', 'anatomy'].map((page) => ({
                src: `og/pwa-screenshot-mobile-${page}.png`,
                sizes: '720x1280',
                type: 'image/png',
                form_factor: 'narrow' as never,
                label: `KINERA ${page} on mobile`,
              })),
            ),
        },
      }),
    ],
    worker: {
      format: 'es',
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      chunkSizeWarningLimit: 1200,
      rollupOptions: {
        output: {
          manualChunks: {
            three: ['three', '@react-three/fiber', '@react-three/drei'],
            react: ['react', 'react-dom', 'react-router-dom', 'zustand'],
            katex: ['katex'],
          },
        },
      },
    },
    test: {
      globals: true,
      environment: 'jsdom',
      setupFiles: ['./src/test-setup.ts'],
      include: ['{src,tests}/**/*.test.{ts,tsx}'],
    },
  };
});
