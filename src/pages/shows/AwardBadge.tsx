import { Badge } from '@mantine/core';

import type { AwardBadgeProps } from '../../types';

/** An award from a show: gold for the best of the breed (BOB and BOS), group or show, blue for the certificates and gray for the rest. */
export function AwardBadge({ award }: AwardBadgeProps) {
    // The reserves are gold too: R.BOG is the 2nd place, so it is higher than BOG 3
    const best = /BOB|BOS|BOG|BIS/.test(award);
    const certificate = award.includes('CAC') && !award.startsWith('R.');

    return (
        <Badge fz="0.875rem" variant="light" color={certificate ? 'blue' : 'gray'} sx={(theme) => ({
            textTransform: 'none',
            flexShrink: 0,
            ...(best && { backgroundColor: theme.colors.yellow[4], color: theme.colors.dark[9] }),
        })}>
            {award}
        </Badge>
    );
}
