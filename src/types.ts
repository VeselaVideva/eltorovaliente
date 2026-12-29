import type { ComponentType, FC, ReactNode } from 'react';

export type Page = {
    path: string;
    label: string;
    /** Pages about the dog are always visible in the header, tools are in the quick menu */
    kind: 'dog' | 'tool';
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
    parent: 'sire' | 'dam';
    /** The dog is on both sides of the pedigree, so its card gets a colored frame */
    linebred: boolean;
    /** The sex chromosome that the male could have got from this dog */
    chromosome?: SexChromosome;
};

export type SexChromosome = 'x' | 'y';

export type ParentIconProps = {
    parent: PedigreeCardProps['parent'];
};

export type ChromosomeDog = {
    name: string;
    /** Place in its generation. The same dog can have several places, and not all of them are in the line */
    position: number;
    parent: PedigreeCardProps['parent'];
    /** Average part of the chromosome that came from this dog, from 0 to 1 */
    share?: number;
};

export type ChromosomeCardProps = {
    chromosome: SexChromosome;
    title: string;
    text: string;
    /** One list of dogs for each generation, starting with the parents */
    line: ChromosomeDog[][];
};

export type Linebreeding = {
    name: string;
    /** Generations in which the dog appears on each side, counted from the parents */
    sireSide: number[];
    damSide: number[];
};

export type Show = {
    /** Day.month.year, for example 16.10.2021 */
    date: string;
    name: string;
    city: string;
    country: string;
    dogClass: string;
    /** The grade and the place in the class, for example "Excellent 1" */
    grade: string;
    awards: string[];
    judge: string;
    /** Shown also in "Best results" */
    best?: boolean;
};

export type ShowsTimelineProps = {
    shows: Show[];
};

export type PlaceIconProps = {
    grade: Show['grade'];
};

export type AwardBadgeProps = {
    award: string;
};

export type Abbreviation = {
    short: string;
    meaning: string;
};

export type PageMeta = {
    title: string;
    description: string;
};
