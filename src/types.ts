import type { ComponentType, FC, ReactNode } from 'react';

export type Page = {
    path: string;
    label: string;
    Component: ComponentType;
};

export type HeaderLink = {
    link: string;
    label: string;
};

export type HeaderMiddleProps = {
    links: HeaderLink[];
    menuLinks: HeaderLink[];
};

export type HealthCardProps = {
    icon: FC<any>;
    color: string;
    title: ReactNode;
    description: string[];
};

export type TitleCardProps = {
    flag: string;
    title: string;
    number: string;
    finished: boolean;
};
