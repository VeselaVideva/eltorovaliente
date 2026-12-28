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
    /** Country of the flag, for its description */
    flagName: string;
    title: string;
    number: string;
    finished: boolean;
};

export type PedigreeDog = {
    name: string;
    details: string[];
    /** Address of the photo; dogs without one have no camera icon */
    photo?: string;
};

export type PedigreeCardProps = {
    dog: PedigreeDog;
    height: number;
    /** Smaller text for the oldest generation */
    compact: boolean;
};

export type PageMeta = {
    title: string;
    description: string;
};
