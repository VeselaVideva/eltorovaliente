import { lazy } from 'react';

import type { Page } from '../types';

// Every page except the home page. Each one gets a route and a link in the menu,
// and its code is only downloaded when someone opens it.
export const pages: Page[] = [
    { path: '/calculator', label: 'Calculator', Component: lazy(() => import('./calculator/CalculatorPage')) },
];
