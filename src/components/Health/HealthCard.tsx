import { Fragment } from "react";

import { Text,ThemeIcon } from "@mantine/core";

import type { HealthCardProps } from "../../types";

export function HealthCard({ icon: Icon, color, title, description }: HealthCardProps) {
    return (
        <div>
            <ThemeIcon variant="light" color={color} size={40} radius={40}>
                <Icon size="1.3rem" stroke={1} />
            </ThemeIcon>
            <Text mt="sm" mb={7} fw={500} lh={1.2}>
                {title}
            </Text>
            <Text size="sm" color="dimmed" sx={{ lineHeight: 1.6 }}>
                {description.map((d, i) => <Fragment key={i}><span>{d}</span><br/></Fragment>)}
            </Text>
        </div>
    );
}
