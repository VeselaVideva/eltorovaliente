import { Group, Paper, SimpleGrid, Text, Title } from '@mantine/core';

import { AwardBadge } from './AwardBadge';
import { PlaceIcon } from './PlaceIcon';
import { shows } from './showsData';

const bestShows = shows.filter(({ best }) => best);

/** A Best in Show award is shown alone, without the smaller awards from the same show. */
const bestAwards = (awards: string[]) => {
    const bestInShow = awards.filter((award) => award.includes('BIS'));
    return bestInShow.length ? bestInShow : awards;
};

/** The shows marked with `best` in the data. The list by year has all their awards. */
export function BestResults() {
    return (
        <>
            <Title order={2} fz="lg" align="center" mb="lg">Best results</Title>
            <SimpleGrid cols={4} spacing="md" breakpoints={[{ maxWidth: 'md', cols: 3 }, { maxWidth: 'sm', cols: 2, spacing: 'xs' }]}>
                {bestShows.map(({ date, name, city, country, dogClass, grade, awards, judge }) => (
                    <Paper key={date + name} withBorder radius="md" p="md">
                        <Group spacing={6} mb="xs" sx={{ columnGap: '0.625rem' }}>
                            {/* The medal always stays beside the grade */}
                            <Group noWrap spacing={6} mih="1.75rem">
                                <Text fw={500} lh={1.3}>{grade}</Text>
                                <PlaceIcon grade={grade} />
                            </Group>
                            {bestAwards(awards).map((award) => <AwardBadge key={award} award={award} />)}
                        </Group>
                        <Text size="sm" fw={500}>{name}</Text>
                        <Text size="sm" color="dimmed">{city}, {country}</Text>
                        <Text size="sm" color="dimmed">{dogClass} class</Text>
                        <Text size="sm" color="dimmed">Judge: {judge}</Text>
                    </Paper>
                ))}
            </SimpleGrid>
        </>
    );
}
