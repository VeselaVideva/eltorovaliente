import {
    Box,
    Container,
    createStyles,
    Group,
    MediaQuery,
    px,
    rem,
    SimpleGrid,
    Space,
    Stack,
    Text,
    Title,
} from '@mantine/core';

import { ChromosomeCard } from './ChromosomeCard';
import { chromosomeColor, xChromosomeLine, yChromosomeLine } from './chromosomes';
import { findLinebreeding, linebreedingColor } from './linebreeding';
import { PedigreeCard } from './PedigreeCard';
import { elToro, GENERATION_LABELS, generations } from './pedigreeData';
import type { ChromosomeDog } from '../../types';

const BASE_HEIGHT = 1008;
const SPACING = '0.5rem';
const getSubHeight = (children: number) => BASE_HEIGHT / children - px(SPACING) * ((children - 1) / children);

const linebreeding = findLinebreeding(generations);
const linebredNames = linebreeding.map(({ name }) => name);

const yLine = yChromosomeLine(generations);
const xLine = xChromosomeLine(generations);
const isIn = (line: ChromosomeDog[][], generation: number, position: number) =>
    line[generation].some((dog) => dog.position === position);

const useStyles = createStyles((theme) => ({
    // The same frame as around the dog's cards, so it also explains them
    linebreeding: {
        width: 'fit-content',
        margin: `${theme.spacing.md} auto 0`,
        padding: `${theme.spacing.xs} ${theme.spacing.md}`,
        border: `${rem(2)} solid ${linebreedingColor(theme)}`,
        borderRadius: theme.radius.md,
    },
    generation: {
        textAlign: 'center',
        fontSize: theme.fontSizes.sm,
        fontWeight: 500,
        color: theme.colorScheme === 'dark' ? theme.colors.dark[2] : theme.colors.gray[6],

        // On phones the generations follow one another, so a line on both sides of the label separates them
        [theme.fn.smallerThan('xs')]: {
            display: 'flex',
            alignItems: 'center',
            gap: theme.spacing.sm,
            marginTop: theme.spacing.lg,

            '&::before, &::after': {
                content: '""',
                flex: 1,
                borderTop: `${rem(1)} solid ${theme.colorScheme === 'dark' ? theme.colors.dark[4] : theme.colors.gray[4]}`,
            },
        },
    },
}));

export default function PedigreePage() {
    const { classes } = useStyles();

    return (
        <Container size="xl">
            <Title order={1} fz="xl" align="center" className="section-title">
                Pedigree of El Toro Valiente
            </Title>
            <Text align="center" fw={500} mt="md">{elToro.name}</Text>
            <Text align="center" fz="sm" color="dimmed">{elToro.details}</Text>
            {linebreeding.map(({ name, sireSide, damSide }) => (
                <Box key={name} className={classes.linebreeding}>
                    <Text align="center" fz="sm">
                        Linebreeding {sireSide.join(', ')} × {damSide.join(', ')} on <Text span fw={500}>{name}</Text>
                    </Text>
                </Box>
            ))}
            <Group position="center" spacing="xs" mt="md">
                {(['y', 'x'] as const).map((chromosome) => (
                    <Text key={chromosome} fz="sm" px="md" py={4} sx={(theme) => ({
                        backgroundColor: chromosomeColor(theme, chromosome),
                        borderRadius: theme.radius.md,
                    })}>
                        His {chromosome.toUpperCase()} chromosome
                    </Text>
                ))}
            </Group>
            <Space h="xl" />
            <SimpleGrid cols={4} spacing={SPACING} breakpoints={[{ maxWidth: 'xs', cols: 1 }, { maxWidth: 'md', cols: 3 }]}>
                {generations.map((dogs, index) => {
                    const oldest = index === generations.length - 1;
                    const column = (
                        <Stack key={index} spacing={SPACING}>
                            <Title order={2} className={classes.generation}>{GENERATION_LABELS[index]}</Title>
                            {dogs.map((dog, position) => (
                                <PedigreeCard key={dog.name} dog={dog} compact={oldest}
                                    parent={position % 2 === 0 ? 'sire' : 'dam'} linebred={linebredNames.includes(dog.name)}
                                    chromosome={isIn(yLine, index, position) ? 'y' : isIn(xLine, index, position) ? 'x' : undefined}
                                    height={getSubHeight(dogs.length)} />
                            ))}
                        </Stack>
                    );
                    return oldest
                        ? <MediaQuery key={index} smallerThan="md" styles={{ display: 'none' }}>{column}</MediaQuery>
                        : column;
                })}
            </SimpleGrid>
            <Space h="xl" />
            <Space h="xl" />
            <SimpleGrid cols={2} spacing="xl" breakpoints={[{ maxWidth: 'sm', cols: 1 }]} sx={{ alignItems: 'start' }}>
                <ChromosomeCard
                    chromosome="y"
                    title="His Y chromosome"
                    text="A male gets his Y chromosome from his sire, who got it from his own sire, and so on. It passes from father to son almost unchanged, so all these males have nearly the same one. El Toro Valiente gives it to every son and to none of his daughters."
                    line={yLine}
                />
                <ChromosomeCard
                    chromosome="x"
                    title="His X chromosome"
                    text="A male has only one X chromosome, and it comes from his dam. A dam mixes the X chromosomes of both her parents, but a sire can only pass on the one from his own dam. The percentages are averages: the real share of a dog can be higher, lower or even zero. El Toro Valiente gives his X to every daughter and to none of his sons."
                    line={xLine}
                />
            </SimpleGrid>
            <Text size="sm" color="dimmed" align="center" mt="lg">
                X and Y are only 2 of a dog’s 78 chromosomes. The other 76 come from both sides of the pedigree, so the dogs that are not listed here are important too.
            </Text>
        </Container>
    );
}
