import type { PageMeta } from '../types';

export const HOME_META: PageMeta = {
    title: 'El Toro Valiente “Nacho” | American Staffordshire Terrier',
    description: 'Meet El Toro Valiente “Nacho”, American Staffordshire Terrier, International Champion and Champion of Bulgaria, Greece, Serbia and North Macedonia. Health and titles.',
};

// Title and description of every other page, for the browser tab, Google and shared links.
// vite.config.ts also uses them, to give each page its own HTML file.
export const pageMeta: Record<string, PageMeta> = {
    '/pedigree': {
        title: 'Pedigree of El Toro Valiente | American Staffordshire Terrier',
        description: 'Pedigree of the AmStaff Karballido Staffs El Toro Valiente, LOE 2581750, by Karballido Staffs Mambo Golden Legend and Karballido Staffs Queen Of Hearts. Four generations.',
    },
    '/shows': {
        title: 'Show Results of El Toro Valiente | American Staffordshire Terrier',
        description: 'Dog show results of the AmStaff El Toro Valiente “Nacho” since 2021: every show in Bulgaria, Serbia, Greece, North Macedonia and the rest of Europe, with class, result and judge.',
    },
    '/calculator': {
        title: 'AmStaff Color Genetics Calculator | El Toro Valiente',
        description: 'Predict the puppy colors of an American Staffordshire Terrier litter from the parents’ coats or DNA results, and learn how the color genes work.',
    },
};
