import { useState } from 'react';

import { Carousel } from '@mantine/carousel';
import { AspectRatio, Container, Image } from "@mantine/core";

import { heroPhotos, photoSources } from "./heroPhotos";

const PHOTO_RATIO = 6000 / 3300;

export function HeroSlider() {
    // At first only the first photo is downloaded
    const [wanted, setWanted] = useState([0]);
    /** Downloads a photo and the ones before and after it, so that they are ready for the next click or swipe. */
    const wantAround = (index: number) => {
        const { length } = heroPhotos;
        setWanted((photos) => [...new Set([...photos, index, (index + 1) % length, (index + length - 1) % length])]);
    };

    return (
        <Container size="xl" style={{ height: 'auto', display: 'flex' }}>
            <Carousel
                sx={{ flex: 1, minWidth: 0 }}
                height="100%"
                slideSize="100%"
                slideGap="xl"
                withIndicators
                loop
                breakpoints={[
                    { maxWidth: 'md', slideSize: '100%' },
                    { maxWidth: 'sm', slideSize: '100%', slideGap: "xs" },
                ]}
                previousControlLabel="Previous photo"
                nextControlLabel="Next photo"
                // The slider also reports photo 0 when the page opens; a mouse, finger or keyboard on it is handled below
                onSlideChange={(index) => index !== 0 && wantAround(index)}
                onPointerEnter={() => wantAround(0)}
                onFocus={() => wantAround(0)}
            >
                {heroPhotos.map(({ name, alt }, index) => (
                    <Carousel.Slide key={name}>
                        {/* The fixed shape keeps the page from jumping when the photo appears */}
                        <AspectRatio ratio={PHOTO_RATIO}>
                            {wanted.includes(index) && <Image alt={alt} imageProps={photoSources(name)}/>}
                        </AspectRatio>
                    </Carousel.Slide>
                ))}
            </Carousel>
        </Container>
    );
}
