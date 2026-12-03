import { defineConfig } from 'vite';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import { resolve } from 'path';

export default defineConfig({
  base: './', // Utilise des chemins relatifs pour le déploiement
  build: {
    assetsDir: 'assets', // <-- AJOUTEZ CETTE LIGNE
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        products: resolve(__dirname, 'products.html'),
        produit: resolve(__dirname, 'produit.html'),
      },
      output: {
        assetFileNames: 'assets/[name]-[hash][extname]',
        chunkFileNames: 'assets/[name]-[hash].js',
        entryFileNames: 'assets/[name]-[hash].js'
      }
    },
  },
  plugins: [
    viteStaticCopy({
      targets: [
        { 
          src: 'public/static/**/*', 
          dest: 'assets' 
        }
      ]
    })
  ],
  // Configuration pour le serveur de développement
  server: {
    fs: {
      allow: ['..']
    }
  }
});
