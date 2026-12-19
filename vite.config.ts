import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function viteEntryPlugin(): Plugin {
  return {
    name: 'vite-entry-plugin',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html.replace(
          /<!--\s*STATIC_ENTRY_START\s*-->[\s\S]*?<!--\s*STATIC_ENTRY_END\s*-->/,
          '<script type="module" src="/src/main.tsx"></script>'
        )
      },
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [viteEntryPlugin(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-gsap': ['gsap', 'lenis'],
        },
      },
    },
  },
})
