import { useEffect, useRef } from 'react';

import { useLocation } from 'react-router';

// Scrolls to the linked section, or to the top when a new page opens
export function useScrollOnNavigation() {
    const { pathname, hash, key } = useLocation();
    const previousPath = useRef(pathname);

    useEffect(() => {
        const samePage = previousPath.current === pathname;
        previousPath.current = pathname;
        const section = hash && document.getElementById(hash.slice(1));

        if (section) {
            section.scrollIntoView({ behavior: samePage ? 'smooth' : 'instant' });
        } else if (!samePage) {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, [pathname, hash, key]);
}
