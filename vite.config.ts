import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
        open: true,
    },
    build: {
        // .cpanel.yml deploys from build/ and build/static
        outDir: 'build',
        assetsDir: 'static',
    },
});
