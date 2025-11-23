import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
    plugins: [react()],
    build: {
        outDir: 'dist',
        rollupOptions: {
            input: {
                popup: resolve(__dirname, 'extension/popup/index.html'),
            },
            output: {
                entryFileNames: 'popup/[name].js',
                chunkFileNames: 'popup/[name].js',
                assetFileNames: 'popup/[name].[ext]',
            },
        },
        copyPublicDir: false,
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, './extension'),
        },
    },
});
