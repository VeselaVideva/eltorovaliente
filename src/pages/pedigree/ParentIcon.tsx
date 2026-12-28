import { IconGenderFemale, IconGenderMale } from '@tabler/icons-react';

import type { ParentIconProps } from '../../types';

/** The sign for sire or dam, in line with the text after it. */
export function ParentIcon({ parent }: ParentIconProps) {
    const Icon = parent === 'sire' ? IconGenderMale : IconGenderFemale;
    return (
        <Icon size="1rem" stroke={2} role="img" aria-label={parent === 'sire' ? 'Sire' : 'Dam'}
            style={{ verticalAlign: '-0.15em', marginRight: '0.25rem' }} />
    );
}
