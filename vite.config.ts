import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';

import { pageMeta } from './src/pages/pageMeta';

const escapeHtml = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Writes build/<page>/index.html for every page, with its own title and description.
// Google and apps that preview shared links read them from the HTML file.
function pageFiles(): Plugin {
    let outDir = '';
    return {
        name: 'page-files',
        apply: 'build',
        configResolved(config) {
            outDir = resolve(config.root, config.build.outDir);
        },
        async closeBundle() {
            const html = await readFile(join(outDir, 'index.html'), 'utf8');
            for (const [path, meta] of Object.entries(pageMeta)) {
                const title = escapeHtml(meta.title);
                const description = escapeHtml(meta.description);
                const page = html
                    .replace(/<title>.*?<\/title>/s, () => `<title>${title}</title>
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://eltorovaliente.com${path}/" />`)
                    .replace(/(<meta\s+name="description"\s+content=")[^"]*/, (_, start) => start + description);
                await mkdir(join(outDir, path), { recursive: true });
                await writeFile(join(outDir, path, 'index.html'), page);
            }
        },
    };
}

export default defineConfig({
    plugins: [react(), pageFiles()],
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
