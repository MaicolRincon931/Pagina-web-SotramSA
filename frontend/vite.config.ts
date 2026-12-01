import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  return {
    plugins: [react(), tailwindcss()],
    base: mode === 'production' ? '/' : '/',
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            // Vendor libraries
            'react-vendor': ['react', 'react-dom'],
            'router': ['react-router-dom'],
            'ui-vendor': ['lucide-react', 'react-hook-form', '@hookform/resolvers'],
            'utils': ['zod', 'axios'],
            // API and auth
            'auth': ['./src/api/AuthAPI.ts'],
            // Components
            'components': [
              './src/components/Header.tsx',
              './src/components/Footer.tsx',
              './src/components/OptimizedImage.tsx'
            ]
          }
        }
      },
      chunkSizeWarningLimit: 600,
      outDir: 'dist',
      assetsDir: 'assets',
      sourcemap: false,
      minify: 'terser'
    },
    server: {
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
          secure: false
        },
        '/uploads': {
          target: 'http://localhost:3000',
          changeOrigin: true,
          secure: false
        }
      }
    }
  };
});
