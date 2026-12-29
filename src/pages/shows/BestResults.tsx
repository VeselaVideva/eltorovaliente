import { Group, Paper, SimpleGrid, Text, Title } from '@mantine/core';

import { AwardBadge } from './AwardBadge';
import { PlaceIcon } from './PlaceIcon';
import { shows } from './showsData';

const bestShows = shows.filter(({ best }) => best);

/** The shows marked with `best` in the data: the Best in Show award, or the grade if there is none. */
export function BestResults() {
    return (
        <>
            <Title order={2} fz="lg" align="center" mb="lg">Best results</Title>
            <SimpleGrid cols={5} spacing="md" breakpoints={[{ maxWidth: 'md', cols: 3 }, { maxWidth: 'sm', cols: 2, spacing: 'xs' }]}>
                {bestShows.map(({ date, name, city, country, dogClass, grade, awards }) => {
                    const bestInShow = awards.find((award) => award.includes('BIS'));
                    return (
                        <Paper key={date + name} withBorder radius="md" p="md">
                            <Group noWrap spacing={6} mb="xs" mih="1.75rem">
                                {bestInShow ? <AwardBadge award={bestInShow} /> : (
                                    <>
                                        <Text fw={500} lh={1.3}>{grade}</Text>
                                        <PlaceIcon grade={grade} />
                                    </>
                                )}
                            </Group>
                            <Text size="sm" fw={500}>{name}</Text>
                            <Text size="sm" color="dimmed">{city}, {country}</Text>
                            <Text size="sm" color="dimmed">{dogClass} class</Text>
                        </Paper>
                    );
                })}
            </SimpleGrid>
        </>
    );
}
