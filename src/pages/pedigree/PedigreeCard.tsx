import { useState } from 'react';

import { Box, Center, createStyles, Loader, Popover, rem, Skeleton, Text, UnstyledButton } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IconCamera } from '@tabler/icons-react';

import { chromosomeColor } from './chromosomes';
import { linebreedingColor } from './linebreeding';
import { ParentIcon } from './ParentIcon';
import type { PedigreeCardProps } from '../../types';

const useStyles = createStyles((theme) => ({
    skeleton: {
        '&::after': {
            opacity: 0.1,
        },
        // On phones the cards are in one column, so each is only as high as its text
        [theme.fn.smallerThan('xs')]: {
            height: 'auto !important',

            '& .pedigree-name': {
                position: 'relative',
                height: 'auto',
                padding: theme.spacing.sm,
            },
        },
    },
    // On the same element as the name, because the skeleton covers its own background
    y: { '& .pedigree-name': { backgroundColor: chromosomeColor(theme, 'y'), borderRadius: theme.radius.md } },
    x: { '& .pedigree-name': { backgroundColor: chromosomeColor(theme, 'x'), borderRadius: theme.radius.md } },
    linebred: {
        '& .pedigree-name': {
            // A shadow, because a border would leave less space for a long name
            boxShadow: `inset 0 0 0 ${rem(2)} ${linebreedingColor(theme)}`,
            borderRadius: theme.radius.md,
        },
    },
    camera: {
        position: 'absolute',
        top: theme.spacing.xs,
        right: theme.spacing.xs,
        opacity: 0.5,
        // Beside the short lines, so that it does not cover a long name
        [theme.fn.smallerThan('xs')]: { top: 'auto', bottom: theme.spacing.sm },
    },
    // The cards of the 4th generation are low, so there too it goes beside the registration number
    cameraLow: { top: 'auto', bottom: theme.spacing.xs },
    // On small laptops the cards are narrow, and a long registration number must stay on one line
    compactDetail: {
        [theme.fn.smallerThan('lg')]: { fontSize: theme.fontSizes.xs },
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
export function PedigreeCard({ dog: { name, details, photo }, height, compact, parent, linebred, chromosome }: PedigreeCardProps) {
    const { classes, cx, theme } = useStyles();
    const [opened, setOpened] = useState(false);
    const [status, setStatus] = useState<'loading' | 'ready' | 'failed'>('loading');
    const besideCard = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

    const text = (
        <Box>
            <Text fz="md" {...(!compact && { fw: 500, lh: 1.2, mb: 6 })}>{name}</Text>
            {details.map((detail, index) => (
                <Text key={detail} size="sm" className={cx({ [classes.compactDetail]: compact })} color={compact ? 'dimmed' : undefined}>
                    {/* In this line and not before the name, so that long names keep their space */}
                    {index === 0 && <ParentIcon parent={parent} />}
                    {detail}
                </Text>
            ))}
        </Box>
    );

    return (
        <Skeleton className={cx(classes.skeleton, chromosome && classes[chromosome], { [classes.linebred]: linebred })} height={height} radius="md" animate={false}>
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
                        <IconCamera className={cx(classes.camera, { [classes.cameraLow]: compact })} size="1.1rem" aria-label="Show photo" />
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
