import { Accordion, Box, Container, Group, Paper, SimpleGrid, Space, Stack, Text, Title } from '@mantine/core';

import { AwardBadge } from './AwardBadge';
import { BestResults } from './BestResults';
import { abbreviations, shows } from './showsData';
import { ShowsTimeline } from './ShowsTimeline';

const yearOf = (date: string) => date.slice(-4);
const years = [...new Set(shows.map(({ date }) => yearOf(date)))].sort().reverse();

// Every placement in the group counts: BOG, R.BOG, BOG 3 and BOG 4. The other awards must match exactly
const isAward = (award: string, label: string) => (label === 'BOG placements' ? award.includes('BOG') : award === label);
const countAward = (label: string) => shows.filter(({ awards }) => awards.some((award) => isAward(award, label))).length;
const summary = [
    { label: 'Shows', value: shows.length },
    { label: 'Countries', value: new Set(shows.map(({ country }) => country)).size },
    // The awards by importance
    ...['BOG placements', 'BOB', 'BOS', 'JBOB', 'CACIB', 'CAC', 'JCAC'].map((award) => ({ label: award, value: countAward(award) })),
];

export default function ShowsPage() {
    return (
        <Container size="xl">
            <Title order={1} fz="xl" align="center" className="section-title">
                Show results of El Toro Valiente
            </Title>
            <Space h="xl" />
            <Space h="xl" />
            <SimpleGrid cols={summary.length} spacing="xs" breakpoints={[{ maxWidth: 'sm', cols: 3 }]}>
                {summary.map(({ label, value }) => (
                    <Box key={label}>
                        <Text align="center" fz="1.75rem" fw={500} lh={1.2}>{value}</Text>
                        <Text align="center" size="sm" color="dimmed">{label}</Text>
                    </Box>
                ))}
            </SimpleGrid>
            <Space h="xl" />
            <Space h="xl" />
            <BestResults />
            <Space h="xl" />
            <Space h="xl" />
            <Accordion variant="separated" order={2}>
                {years.map((year) => {
                    const showsOfYear = shows.filter(({ date }) => yearOf(date) === year);
                    return (
                        <Accordion.Item key={year} value={year}>
                            <Accordion.Control>
                                <Text span fw={500}>{year}</Text>
                                <Text span color="dimmed"> · {showsOfYear.length} {showsOfYear.length === 1 ? 'show' : 'shows'}</Text>
                            </Accordion.Control>
                            <Accordion.Panel>
                                <ShowsTimeline shows={showsOfYear} />
                            </Accordion.Panel>
                        </Accordion.Item>
                    );
                })}
            </Accordion>
            <Space h="xl" />
            <Space h="xl" />
            <Paper withBorder radius="md" p="lg">
                <Title order={2} fz="lg" mb="lg">What the abbreviations mean</Title>
                {/* On large screens the right column is as wide as its longest text, so that each one is on 1 line */}
                <SimpleGrid cols={2} spacing="xl" verticalSpacing="sm" breakpoints={[{ maxWidth: 'sm', cols: 1 }]}
                    sx={(theme) => ({ [theme.fn.largerThan('lg')]: { gridTemplateColumns: 'minmax(0, 1fr) max-content' } })}>
                    {abbreviations.map((column) => (
                        <Stack key={column[0].short} spacing="sm">
                            {column.map(({ short, meaning }) => (
                                <Group key={short} noWrap align="flex-start" spacing="sm">
                                    <Box w={72} sx={{ flexShrink: 0 }}><AwardBadge award={short} /></Box>
                                    <Text size="sm">{meaning}</Text>
                                </Group>
                            ))}
                        </Stack>
                    ))}
                </SimpleGrid>
            </Paper>
        </Container>
    );
}
