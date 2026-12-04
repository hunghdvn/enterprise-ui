import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: 'src/index.ts',
      name: 'EnterpriseUI',
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rolldownOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        assetFileNames: (assetInfo) => {
          const name = assetInfo.names[0] ?? assetInfo.name ?? '';
          if (name.endsWith('.css')) return 'style.css';
          return name;
        },
      },
    },
    cssCodeSplit: false,
  },
});
