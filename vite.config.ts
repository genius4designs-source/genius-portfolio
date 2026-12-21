import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// النشر على GitHub Pages تحت مسار /genius-portfolio/
export default defineConfig({
    base: '/genius-portfolio/',
    plugins: [react()],
    build: {
        outDir: 'docs',
        emptyOutDir: true,
        rollupOptions: {
            output: {
                entryFileNames: 'assets/app.js',
                chunkFileNames: 'assets/[name].js',
                assetFileNames: 'assets/[name][extname]',
            },
        },
    },
});
