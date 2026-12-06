import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler', { target: '19' }]]
      }
    })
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
