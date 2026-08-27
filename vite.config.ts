import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Raise the warning threshold so Vite doesn't warn on large vendor chunks
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        // Phase 4: Manual chunking to split large vendor libs into cacheable assets
        manualChunks: (id: string) => {
          // Monaco editor — very large, loaded lazily only on lesson workspace tab
          if (id.includes('@monaco-editor') || id.includes('monaco-editor')) {
            return 'vendor-monaco';
          }
          // Recharts + d3 dependencies — loaded only on dashboard analytics
          if (id.includes('recharts') || id.includes('d3-') || id.includes('victory-')) {
            return 'vendor-charts';
          }
          // React core + router
          if (id.includes('react-dom') || id.includes('react-router')) {
            return 'vendor-react';
          }
          // Supabase client
          if (id.includes('@supabase')) {
            return 'vendor-supabase';
          }
        },
      },
    },
  },
})
