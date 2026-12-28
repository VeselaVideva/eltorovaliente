import { ActionIcon, Container, createStyles, Group, rem, Text,useMantineColorScheme } from '@mantine/core';
import { IconBrandInstagram, IconBrandTiktokFilled, IconChevronUp, IconDna, IconMail } from '@tabler/icons-react';

const useStyles = createStyles((theme) => ({
    footer: {
        marginTop: rem(120),
        borderTop: `${rem(1)} solid ${
            theme.colorScheme === 'dark' ? theme.colors.dark[5] : theme.colors.gray[2]
        }`,
    },

    inner: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        // 5px less than "xl", because the round buttons are 10px higher than the rest of the row needs
        paddingTop: `calc(${theme.spacing.xl} - ${rem(5)})`,
        paddingBottom: `calc(${theme.spacing.xl} - ${rem(5)})`,

        [theme.fn.smallerThan('xs')]: {
            flexDirection: 'column',
        },
    },

    // A calm circle that takes the color of the network when someone points at it or presses it
    social: {
        color: theme.colorScheme === 'dark' ? theme.colors.dark[0] : theme.colors.gray[7],
        backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[1],
        transition: 'transform 150ms ease, color 150ms ease',

        '&:hover, &:focus-visible, &:active': {
            color: theme.white,
            transform: 'translateY(-2px)',
        },
        '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover, &:focus-visible, &:active': { transform: 'none' } },
    },

    instagram: {
        '&:hover, &:focus-visible, &:active': {
            background: 'linear-gradient(45deg, #f58529, #dd2a7b 50%, #8134af)',
        },
    },

    tiktok: {
        '&:hover, &:focus-visible, &:active': {
            color: theme.colorScheme === 'dark' ? theme.black : theme.white,
            backgroundColor: theme.colorScheme === 'dark' ? theme.white : theme.black,
        },
    },

    email: {
        '&:hover, &:focus-visible, &:active': {
            backgroundColor: theme.colors.blue[8],
        },
    },

    links: {
        [theme.fn.smallerThan('xs')]: {
            marginTop: theme.spacing.md,
        },
    },
}));

export function Footer() {
    const { classes, cx } = useStyles();
    const { colorScheme } = useMantineColorScheme();
    const dark = colorScheme === 'dark';

    const goToAnchor = () => {
        window.location.href = "#gototop";
    };

    return (
        <footer className={classes.footer}>
            <Container className={classes.inner} size="xl">
                <Text fz="lg" align="center" className="logo-title">
                    EL TORO VALIENTE
                </Text>
                <ActionIcon
                    variant="outline"
                    color={dark ? 'yellow' : 'blue'}
                    onClick={() => goToAnchor()}
                    title="Go to Top"
                >
                    <IconChevronUp size="1.1rem" />
                </ActionIcon>
                <Group spacing="sm" className={classes.links} position="right" noWrap>
                    {/* <ActionIcon title="OFA Profile" size="lg" component="a" href="https://ofa.org/advanced-search/?appnum=2442877" target="_blank">
                        <IconDna size="1.35rem" stroke={1.5} />
                    </ActionIcon> */}
                    <ActionIcon title="Instagram" size={44} radius="xl" className={cx(classes.social, classes.instagram)}
                        component="a" href="https://www.instagram.com/vesela_5/" target="_blank" rel="noreferrer">
                        <IconBrandInstagram size="1.5rem" stroke={1.75} />
                    </ActionIcon>
                    <ActionIcon title="TikTok" size={44} radius="xl" className={cx(classes.social, classes.tiktok)}
                        component="a" href="https://www.tiktok.com/@eltorovaliente" target="_blank" rel="noreferrer">
                        <IconBrandTiktokFilled size="1.4rem" />
                    </ActionIcon>
                    <ActionIcon title="Send me an email" size={44} radius="xl" className={cx(classes.social, classes.email)}
                        component="a" href="mailto:vesela.videva@gmail.com">
                        <IconMail size="1.5rem" stroke={1.75} />
                    </ActionIcon>
                </Group>
            </Container>
        </footer>
    );
}