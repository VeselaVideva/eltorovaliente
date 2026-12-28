import { Burger, Container, createStyles, Group, Header, Menu, rem, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Link, useLocation } from 'react-router';

import { ThemeToggle } from "./utils/ThemeSwitch";
import type { HeaderLink, HeaderMiddleProps } from "../../types";

const useStyles = createStyles((theme) => ({
    // On phones the content starts higher, so that more of the first photo is seen
    header: {
        marginBottom: rem(120),

        [theme.fn.smallerThan('sm')]: {
            marginBottom: rem(48),
        },
    },

    inner: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%',

        [theme.fn.smallerThan('sm')]: {
            justifyContent: 'flex-start',
        },
    },

    links: {
        flex: 1,
        marginRight: theme.spacing.md,

        [theme.fn.smallerThan('sm')]: {
            display: 'none',
        },
    },

    social: {
        flex: 1,
        gap: theme.spacing.xl,

        [theme.fn.smallerThan('sm')]: {
            flex: 'none',
            gap: rem(16),
            marginLeft: 'auto',
        },

        // The buttons look 28px large, but react to a finger on 44px
        '& > button': {
            position: 'relative',

            '&::after': {
                content: '""',
                position: 'absolute',
                inset: rem(-9), // measured from inside the border
            },
        },
    },

    // Section links are in the header itself on larger screens
    mobileOnly: {
        [theme.fn.largerThan('sm')]: {
            display: 'none',
        },
    },

    link: {
        display: 'block',
        lineHeight: 1,
        padding: `${rem(8)} ${rem(12)}`,
        borderRadius: theme.radius.sm,
        textDecoration: 'none',
        color: theme.colorScheme === 'dark' ? theme.colors.dark[0] : theme.colors.gray[7],
        fontSize: theme.fontSizes.sm,
        fontWeight: 500,

        '&:hover': {
            backgroundColor: theme.colorScheme === 'dark' ? theme.colors.dark[6] : theme.colors.gray[0],
        },
    },

    linkActive: {
        '&, &:hover': {
            backgroundColor: theme.fn.variant({ variant: 'light', color: theme.primaryColor }).background,
            color: theme.fn.variant({ variant: 'light', color: theme.primaryColor }).color,
        },
    },
}));

export function HeaderMiddle({ links, menuLinks }: HeaderMiddleProps) {
    const [opened, { open, close }] = useDisclosure(false);
    const { pathname, hash } = useLocation();
    const page = pathname.replace(/(.)\/$/, '$1');
    const isActive = (link: string) => link === page || link === page + hash;
    const { classes, cx } = useStyles();

    const items = links.map((link) => (
        <Link
            key={link.label}
            to={link.link}
            className={cx(classes.link, { [classes.linkActive]: isActive(link.link) })}
        >
            { link.label }
        </Link>
    ));

    const menuItem = ({ link, label }: HeaderLink, className?: string) => (
        <Menu.Item
            key={label}
            component={Link}
            to={link}
            className={cx(className, { [classes.linkActive]: isActive(link) })}
        >
            { label }
        </Menu.Item>
    );

    return (
        <Header height={{ base: 56, sm: 64 }} className={classes.header}>
            <Container className={classes.inner} size="xl">
                <Group className={classes.links} spacing={5} noWrap>
                    { items }
                </Group>
                <Text component={Link} to="/" fz="xl" align="center" className="logo-title">
                    EL TORO VALIENTE
                </Text>
                <Group className={classes.social} position="right" noWrap>
                    <Menu opened={opened} onOpen={open} onClose={close} width={200} position="bottom-end">
                        <Menu.Target>
                            <Burger opened={opened} size="sm" aria-label="Menu" />
                        </Menu.Target>
                        <Menu.Dropdown>
                            { links.map((link) => menuItem(link, classes.mobileOnly)) }
                            { menuLinks.map((link) => menuItem(link)) }
                        </Menu.Dropdown>
                    </Menu>
                    <ThemeToggle />
                </Group>
            </Container>
        </Header>
    );
}