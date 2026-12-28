import type { MantineTheme } from '@mantine/core';

import type { Linebreeding, PedigreeDog } from '../../types';

/** Color of the frame around the dogs that are on both sides of the pedigree. */
export const linebreedingColor = (theme: MantineTheme) =>
    theme.colorScheme === 'dark' ? theme.colors.yellow[6] : theme.colors.orange[8];

/** Dogs found on both sides of the pedigree, with the generations in which they appear, for example 4 x 3.
 *  The first half of every generation is the sire's side and the second half the dam's side. */
export function findLinebreeding(generations: PedigreeDog[][]): Linebreeding[] {
    const generationsOf = (name: string, side: 'sire' | 'dam') =>
        generations.flatMap((dogs, index) => {
            const half = dogs.length / 2;
            const ownSide = side === 'sire' ? dogs.slice(0, half) : dogs.slice(half);
            return ownSide.some((dog) => dog.name === name) ? [index + 1] : [];
        });

    return [...new Set(generations.flat().map((dog) => dog.name))]
        .map((name) => ({ name, sireSide: generationsOf(name, 'sire'), damSide: generationsOf(name, 'dam') }))
        .filter(({ sireSide, damSide }) => sireSide.length > 0 && damSide.length > 0);
}
