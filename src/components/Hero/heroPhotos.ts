/** The photos of the slider. The descriptions are for Google and for people who cannot see the photos. */
export const heroPhotos = [
    { name: 'bg_01', alt: 'El Toro Valiente, a red and white American Staffordshire Terrier, trotting at a dog show' },
    { name: 'bg_02', alt: 'El Toro Valiente standing beside his handler in a dog show ring' },
    { name: 'bg_03', alt: 'El Toro Valiente trotting on a lead past a white fence at a dog show' },
    { name: 'bg_04', alt: 'El Toro Valiente on the podium at the Amstaff Major 2023 show in Novi Sad, Serbia' },
    { name: 'bg_05', alt: 'El Toro Valiente trotting beside his handler, with people watching' },
];

/** Widths of the copies in public/images, such as bg_01-1300.webp. The originals (bg_01.jpg) are kept there too. */
const WIDTHS = [800, 1300, 2600];
const fileOf = (name: string, width: number) => `/images/${name}-${width}.webp`;

/** Lets the browser choose the smallest copy that is still sharp on its screen. */
export const photoSources = (name: string) => ({
    src: fileOf(name, 2600),
    srcSet: WIDTHS.map((width) => `${fileOf(name, width)} ${width}w`).join(', '),
    // A photo fills the page up to 1288px: the "xl" container (1320px) without its padding
    sizes: '(min-width: 1320px) 1288px, calc(100vw - 32px)',
});
