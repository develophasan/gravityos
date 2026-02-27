import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    base: './',
    root: '.',
    server: {
        port: 5173,
        strictPort: true,
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            'gravity-os-shared': path.resolve(__dirname, '../shared/src'),
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
    },
});
