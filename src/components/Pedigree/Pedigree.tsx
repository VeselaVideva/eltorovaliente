import {
    Anchor,
    Container,
    MediaQuery,
    px,
    SimpleGrid,
    Space,
    Stack,
    Text,
} from '@mantine/core';

import { PedigreeCard } from './PedigreeCard';
import { generations } from './pedigreeData';

const BASE_HEIGHT = 1008;
const SPACING = '0.5rem';
const getSubHeight = (children: number) => BASE_HEIGHT / children - px(SPACING) * ((children - 1) / children);

export function Pedigree() {
    return (
        <Container size="xl">
            <Text id="pedigree" fz="xl" align="center" className="section-title">
                Pedigree
                <Anchor href="#pedigree" aria-hidden="true"></Anchor>
            </Text>
            <Space h="xl" />
            <Space h="xl" />
            <SimpleGrid cols={4} spacing={SPACING} breakpoints={[{ maxWidth: 'xs', cols: 1 }, { maxWidth: 'md', cols: 3 }]}>
                {generations.map((dogs, index) => {
                    const oldest = index === generations.length - 1;
                    const column = (
                        <Stack key={index} spacing={SPACING}>
                            {dogs.map((dog) => (
                                <PedigreeCard key={dog.name} dog={dog} compact={oldest}
                                    height={getSubHeight(dogs.length)} />
                            ))}
                        </Stack>
                    );
                    return oldest
                        ? <MediaQuery key={index} smallerThan="md" styles={{ display: 'none' }}>{column}</MediaQuery>
                        : column;
                })}
            </SimpleGrid>
        </Container>
    );
}
