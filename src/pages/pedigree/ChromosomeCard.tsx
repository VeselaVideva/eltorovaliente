import { Box, Group, Paper, Stack, Text, Title } from '@mantine/core';

import { chromosomeColor } from './chromosomes';
import { ParentIcon } from './ParentIcon';
import { GENERATION_LABELS } from './pedigreeData';
import type { ChromosomeCardProps } from '../../types';

/** Explains one sex chromosome and lists the ancestors it came from. */
export function ChromosomeCard({ chromosome, title, text, line }: ChromosomeCardProps) {
    return (
        <Paper radius="md" p="lg" sx={(theme) => ({ backgroundColor: chromosomeColor(theme, chromosome) })}>
            <Title order={2} fz="lg" mb="xs">{title}</Title>
            <Text size="sm" mb="lg">{text}</Text>
            <Stack spacing="md">
                {line.map((dogs, index) => (
                    <Box key={GENERATION_LABELS[index]}>
                        <Text size="sm" color="dimmed">{GENERATION_LABELS[index]}</Text>
                        {dogs.map(({ name, parent, share }) => (
                            <Group key={name} position="apart" noWrap spacing="sm">
                                <Text><ParentIcon parent={parent} />{name}</Text>
                                {share !== undefined && <Text size="sm">{share * 100}%</Text>}
                            </Group>
                        ))}
                    </Box>
                ))}
            </Stack>
        </Paper>
    );
}
