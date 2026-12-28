import type { MantineTheme } from '@mantine/core';

import type { ChromosomeDog, PedigreeDog, SexChromosome } from '../../types';

/** Background of everything about one chromosome: light blue for Y and soft pink for X. */
export function chromosomeColor({ colorScheme, colors, fn }: MantineTheme, chromosome: SexChromosome): string {
    if (colorScheme === 'dark') return fn.rgba(chromosome === 'y' ? colors.blue[8] : colors.pink[8], 0.12);
    return chromosome === 'y' ? '#f0f8ff' : '#fff3f8';
}

// In every generation the dogs are in pairs, sire first: the parents of dog i are dogs 2i and 2i + 1 of the next one

/** The males that passed the Y chromosome down to a male: his sire, his sire's sire and so on. */
export const yChromosomeLine = (generations: PedigreeDog[][]): ChromosomeDog[][] =>
    generations.map(([{ name }]) => [{ name, position: 0, parent: 'sire' }]);

/** The dogs that a male's X chromosome can come from, with the average share of it that each one gave.
 *  He gets it from his dam. A dam mixes the X of both her parents, a sire passes on the one from his own dam. */
export function xChromosomeLine(generations: PedigreeDog[][]): ChromosomeDog[][] {
    let shares = [0, 1];
    return generations.map((dogs) => {
        const line = dogs.flatMap(({ name }, i): ChromosomeDog[] =>
            shares[i] ? [{ name, position: i, parent: i % 2 === 0 ? 'sire' : 'dam', share: shares[i] }] : []);
        shares = shares.flatMap((share, i) => (i % 2 === 0 ? [0, share] : [share / 2, share / 2]));
        return line;
    });
}
