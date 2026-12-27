import { useEffect } from 'react';

import { useLocation } from 'react-router';

import { HOME_META, pageMeta } from '../pages/pageMeta';

// Keeps the title and description right when someone moves between pages without reloading
export function usePageMeta() {
    const { pathname } = useLocation();

    useEffect(() => {
        const { title, description } = pageMeta[pathname.replace(/\/$/, '')] ?? HOME_META;
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }, [pathname]);
}
