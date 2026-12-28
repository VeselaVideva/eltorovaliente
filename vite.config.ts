import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';

import { HOME_META, pageMeta } from './src/pages/pageMeta';
import type { PageMeta } from './src/types';

const escapeHtml = (text: string) =>
    text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const SITE = 'https://eltorovaliente.com';
const urlOf = (path: string) => `${SITE}${path === '/' ? '' : path}/`;

function withMeta(html: string, path: string, meta: PageMeta): string {
    const title = escapeHtml(meta.title);
    const description = escapeHtml(meta.description);
    return html
        .replace(/<title>.*?<\/title>/s, () => `<title>${title}</title>
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${urlOf(path)}" />`)
        .replace(/(<meta\s+name="description"\s+content=")[^"]*/, (_, start) => start + description);
}

// Writes an index.html for every page, with its own title and description, and a sitemap.xml that lists them all.
// Google and apps that preview shared links read them from these files.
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
            const allPages = Object.entries({ '/': HOME_META, ...pageMeta });
            for (const [path, meta] of allPages) {
                await mkdir(join(outDir, path), { recursive: true });
                await writeFile(join(outDir, path, 'index.html'), withMeta(html, path, meta));
            }
            const urls = allPages.map(([path]) => `  <url><loc>${urlOf(path)}</loc></url>`).join('\n');
            await writeFile(join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`);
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
