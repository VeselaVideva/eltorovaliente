import { Group,Image, Text, ThemeIcon } from "@mantine/core";

import type { TitleCardProps } from "../../types";

export function TitleCard({ flag, flagName, title, number, finished }: TitleCardProps) {
    return (
        <Group noWrap>
            <ThemeIcon variant="light" size={60} radius={60} opacity={finished ? 1 : .35}>
                <Image src={flag} alt={`Flag of ${flagName}`}/>
            </ThemeIcon>
            <div>
                <Text fz="lg" fw={500}>
                    {title}
                </Text>
                <Text fz="xs" tt="uppercase" fw={700} c="dimmed">
                    {number}
                </Text>
            </div>
        </Group>
    );
}
