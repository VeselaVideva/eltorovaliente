import { Group, SimpleGrid, Text, ThemeIcon, Timeline } from '@mantine/core';
import { IconTrophy } from '@tabler/icons-react';

import { AwardBadge } from './AwardBadge';
import { PlaceIcon } from './PlaceIcon';
import type { ShowsTimelineProps } from '../../types';

const COLUMNS = 3;

/** The shows of one year in up to 3 columns, read from top to bottom. */
export function ShowsTimeline({ shows }: ShowsTimelineProps) {
    // At least 2 in a column, so that a year with 2 shows is one timeline
    const perColumn = Math.max(2, Math.ceil(shows.length / COLUMNS));
    const columns = Array.from({ length: Math.ceil(shows.length / perColumn) }, (_, i) =>
        shows.slice(i * perColumn, (i + 1) * perColumn));

    return (
        <SimpleGrid cols={COLUMNS} breakpoints={[{ maxWidth: 'sm', cols: 1 }]}>
            {columns.map((column) => (
                <Timeline key={column[0].date + column[0].name} active={-1} bulletSize={40} lineWidth={1} align="left">
                    {column.map(({ date, name, city, country, dogClass, grade, awards, judge }) => (
                        <Timeline.Item
                            key={date + name}
                            bullet={<ThemeIcon variant="light" size={40} radius={40}><IconTrophy size="1.3rem" stroke={1} /></ThemeIcon>}
                            title={`${name} - ${city}, ${country.toUpperCase()}`}>
                            <Text color="dimmed" size="md">{date} - {dogClass} class</Text>
                            <Group spacing={6}>
                                <Text color="dimmed" size="md">{grade}</Text>
                                <PlaceIcon grade={grade} />
                                {awards.map((award) => <AwardBadge key={award} award={award} />)}
                            </Group>
                            <Text color="dimmed" size="md">Judge: {judge}</Text>
                        </Timeline.Item>
                    ))}
                </Timeline>
            ))}
        </SimpleGrid>
    );
}
