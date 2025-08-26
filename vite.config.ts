import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

import path from 'path';
import fs from 'fs';

export function renameCssPlugin() {
  return {
    name: 'rename-css-plugin',
    closeBundle() {
      const jsDir = path.resolve(__dirname, '../wwwroot/js');
      const assetsDir = path.join(jsDir, 'assets');

      // Ensure assets folder exists
      if (!fs.existsSync(assetsDir)) {
        fs.mkdirSync(assetsDir, { recursive: true });
        console.log(`Created folder: ${assetsDir}`);
      }

      // Find the hashed CSS file in jsDir
      const files = fs.readdirSync(jsDir);
      const cssFile = files.find(file => file.endsWith('.css'));

      if (cssFile) {
        const oldPath = path.join(jsDir, cssFile);
        const newPath = path.join(assetsDir, 'mainComponent.css');

        fs.renameSync(oldPath, newPath);
        console.log(`Moved and renamed ${cssFile} → mainComponent.css`);
      } else {
        console.warn('No CSS file found to rename.');
      }
    }
  };
}

export default defineConfig({
  plugins: [react(),viteSingleFile(), renameCssPlugin()],
  resolve: {
    alias: {
      components: path.resolve(__dirname, 'src/components'),
    },
  },
  build: {
    outDir: '../wwwroot/js',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        mainComponent: './src/MainComponent.tsx', // MainComponent.tsx the entrance point
      },
      output: {
        entryFileNames: 'mainComponent.js',
        format: 'es', // Using ES modules
        inlineDynamicImports: true
      },
      // The react libraries should be provided by the host application
      external: [
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
      ],
    },
  },
});