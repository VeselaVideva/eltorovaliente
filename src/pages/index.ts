import { lazy } from 'react';

import type { Page } from '../types';

// Every page except the home page. Each one gets a route and a link: in the header
// for pages about the dog, or in the quick menu for tools,
// and its code is only downloaded when someone opens it.
export const pages: Page[] = [
    { path: '/pedigree', label: 'Pedigree', kind: 'dog', Component: lazy(() => import('./pedigree/PedigreePage')) },
    { path: '/shows', label: 'Shows', kind: 'dog', Component: lazy(() => import('./shows/ShowsPage')) },
    { path: '/calculator', label: 'Calculator', kind: 'tool', Component: lazy(() => import('./calculator/CalculatorPage')) },
];
