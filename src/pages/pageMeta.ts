import type { PageMeta } from '../types';

export const HOME_META: PageMeta = { title: 'El Toro Valiente', description: 'El Toro Valiente' };

// Title and description of every other page, for the browser tab, Google and shared links.
// vite.config.ts also uses them, to give each page its own HTML file.
export const pageMeta: Record<string, PageMeta> = {
    '/calculator': {
        title: 'AmStaff Color Genetics Calculator | El Toro Valiente',
        description: 'Predict the puppy colors of an American Staffordshire Terrier litter from the parents’ coats or DNA results, and learn how the color genes work.',
    },
};
