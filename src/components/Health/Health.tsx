import { Anchor,Container, SimpleGrid, Text } from '@mantine/core';

import { HealthCard } from "./HealthCard";
import { healthData } from "./healthData";

export function Health() {
    const cards = healthData.map((card, index) => <HealthCard {...card} key={index}/>);

    return (
        <Container size="xl">
            <Text id="health" fz="xl" align="center" className="section-title">
                Health
                <Anchor href="#health" aria-hidden="true"></Anchor>
            </Text>
            <SimpleGrid
                mt={60}
                cols={4}
                spacing={32}
                breakpoints={[
                    { maxWidth: 980, cols: 2, spacing: 'xl' },
                    { maxWidth: 755, cols: 1, spacing: 'xl' },
                ]}
            >
                {cards}
            </SimpleGrid>
        </Container>
    );
}