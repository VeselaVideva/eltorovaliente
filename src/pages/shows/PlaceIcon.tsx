import type { PlaceIconProps } from '../../types';

/** The first three places: gold, silver and bronze, each with a darker edge. */
const MEDALS = [
    { fill: '#ffd43b', edge: '#c98a00' },
    { fill: '#d5dbe1', edge: '#7d8791' },
    { fill: '#d98c4f', edge: '#9a5a26' },
];

/** The round petals of the rosette, as angles in degrees. */
const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];

/** A medal for Excellent 1, 2 and 3, and a rosette for Excellent 4. The other grades have no icon. */
export function PlaceIcon({ grade }: PlaceIconProps) {
    const place = Number(/^Excellent ([1-4])\b/.exec(grade)?.[1]);
    if (!place) return null;

    const medal = MEDALS[place - 1];
    // Hidden from screen readers, because the grade beside it already says the place
    return (
        <svg width="1.25rem" height="1.25rem" viewBox="0 0 24 24" style={{ flexShrink: 0 }} aria-hidden>
            {medal ? (
                <>
                    <path d="M5 1h5l4 9H9z" fill="#4dabf7" />
                    <path d="M19 1h-5l-4 9h5z" fill="#1971c2" />
                    <circle cx="12" cy="15.5" r="6.75" fill={medal.fill} stroke={medal.edge} strokeWidth="1.5" />
                </>
            ) : (
                <>
                    <path d="M8 12l-3.5 10.5 4-1.5 2.5 2.5 2-10z" fill="#4dabf7" />
                    <path d="M16 12l3.5 10.5-4-1.5-2.5 2.5-2-10z" fill="#1971c2" />
                    {PETALS.map((angle) => (
                        <circle key={angle} cx="12" cy="3.9" r="2.9" fill="#4dabf7" transform={`rotate(${angle} 12 9)`} />
                    ))}
                    <circle cx="12" cy="9" r="4.25" fill="#fff" stroke="#1971c2" strokeWidth="1" />
                </>
            )}
        </svg>
    );
}
