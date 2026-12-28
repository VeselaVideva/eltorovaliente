import { useState } from 'react';

import { Box, Center, createStyles, Loader, Popover, Skeleton, Text, UnstyledButton } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IconCamera } from '@tabler/icons-react';

import type { PedigreeCardProps } from '../../types';

const useStyles = createStyles((theme) => ({
    skeleton: {
        '&::after': {
            opacity: 0.1,
        },
    },
    camera: {
        position: 'absolute',
        top: theme.spacing.xs,
        right: theme.spacing.xs,
        opacity: 0.5,
    },
    photo: {
        display: 'block',
        maxWidth: 'min(26rem, 85vw)',
        maxHeight: '60vh',
        // Below or above the name there is less than half a screen
        [theme.fn.smallerThan('md')]: { maxHeight: '40vh' },
        borderRadius: theme.radius.md,
    },
}));

/** A dog in the pedigree. Its photo opens on hover, tap or Enter. */
export function PedigreeCard({ dog: { name, details, photo }, height, compact }: PedigreeCardProps) {
    const { classes, theme } = useStyles();
    const [opened, setOpened] = useState(false);
    const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
    const besideCard = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

    const text = (
        <Box>
            <Text fz="md" {...(!compact && { fw: 500, lh: 1.2, mb: 6 })}>{name}</Text>
            {details.map((detail) => (
                <Text key={detail} fz="sm" color={compact ? 'dimmed' : undefined}>{detail}</Text>
            ))}
        </Box>
    );

    return (
        <Skeleton className={classes.skeleton} height={height} radius="md" animate={false}>
            {photo && status !== 'failed' ? (
                <Popover opened={opened} onChange={setOpened} withRoles={false} position={besideCard ? 'right' : 'bottom'}
                    withinPortal shadow="xl" radius="md" transitionProps={{ transition: 'fade', duration: 200 }}>
                    {/* A finger also "enters" and "leaves" a card, so only a real mouse opens it by hovering */}
                    <UnstyledButton className="pedigree-name" aria-haspopup="dialog" aria-expanded={opened}
                        onPointerEnter={(e) => e.pointerType === 'mouse' && setOpened(true)}
                        onPointerLeave={(e) => e.pointerType === 'mouse' && setOpened(false)}
                        onClick={() => setOpened(true)}
                        onKeyDown={(e) => e.key === 'Escape' && setOpened(false)}
                        onBlur={() => setOpened(false)}>
                        <Popover.Target>{text}</Popover.Target>
                        <IconCamera className={classes.camera} size="1.1rem" aria-label="Show photo" />
                    </UnstyledButton>
                    <Popover.Dropdown p={4}>
                        {status === 'loading' && <Center w={260} h={180}><Loader size="sm" /></Center>}
                        <img className={classes.photo} src={photo} alt={name}
                            style={status === 'loading' ? { display: 'none' } : undefined}
                            onLoad={() => setStatus('ready')} onError={() => setStatus('failed')} />
                    </Popover.Dropdown>
                </Popover>
            ) : (
                <Box className="pedigree-name">{text}</Box>
            )}
        </Skeleton>
    );
}
