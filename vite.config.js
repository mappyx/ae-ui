import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
    build: {
        outDir: 'dist',
        lib: {
            entry: resolve(__dirname, 'src/js/main.js'),
            formats: ['es', 'umd'],
            name: 'AEUI',
            fileName: (format) => `ae.${format}.js`
        },
        rollupOptions: {
            output: {
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name && assetInfo.name.endsWith('.css')) return 'ae.css';
                    return assetInfo.name;
                }
            }
        }
    },
    server: {
        open: '/demo/index.html'
    }
});
