'use client'

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { AboutPhoto } from "../../data/aboutPhotos";

// Rotation (degrees) for each position in the stack: 0 = top card.
const STACK_ROTATION = [0, 4, -5, 7, -8, 3];
// Extra spread when the stack fans out (hover / keyboard focus).
const FAN_ROTATION = [0, 9, -10, 15, -16, 6];
const FAN_OFFSET_X = [0, 36, -36, 64, -64, 20];

type PhotoStackProps = {
    photos: AboutPhoto[];
};

// Photos as a stack of polaroid-style cards.
// - 1 photo: just the card.
// - 2+ photos: the stack fans out a little on hover/focus; click, tap,
//   Enter or Space brings the next photo to the front.
// With "reduce motion" (MotionProvider in layout.tsx), cards change without flying.
export default function PhotoStack({ photos }: PhotoStackProps) {
    const [current, setCurrent] = useState(0);
    const [fanned, setFanned] = useState(false);
    const count = photos.length;

    if (count === 0) return null;

    if (count === 1) {
        return (
            <div className="relative mx-auto aspect-4/5 w-64 md:w-72">
                <PhotoCard photo={photos[0]} priority />
            </div>
        );
    }

    const showNext = () => setCurrent((index) => (index + 1) % count);
    const top = photos[current];

    return (
        <div className="mx-auto w-64 md:w-72">
            <button
                type="button"
                onClick={showNext}
                onMouseEnter={() => setFanned(true)}
                onMouseLeave={() => setFanned(false)}
                onFocus={() => setFanned(true)}
                onBlur={() => setFanned(false)}
                aria-label={`Show next photo (photo ${current + 1} of ${count})`}
                className="
                    relative block aspect-4/5 w-full cursor-pointer rounded-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                    focus-visible:ring-offset-4 focus-visible:ring-offset-bg
                "
            >
                {photos.map((photo, index) => {
                    // Position in the stack: 0 = top card
                    const position = (index - current + count) % count;
                    const slot = position % STACK_ROTATION.length;

                    return (
                        <motion.div
                            key={`${index}-${photo.src}`}
                            className="absolute inset-0"
                            style={{ zIndex: count - position }}
                            animate={{
                                rotate: fanned ? FAN_ROTATION[slot] : STACK_ROTATION[slot],
                                x: fanned ? FAN_OFFSET_X[slot] : 0,
                            }}
                            transition={{ type: "spring", stiffness: 260, damping: 24 }}
                        >
                            <PhotoCard photo={photo} priority={position === 0} />
                        </motion.div>
                    );
                })}
            </button>

            {/* Counter (the caption is on the card). aria-live: screen readers hear the change. */}
            <p aria-live="polite" className="mt-6 text-center font-mono text-xs tracking-[0.15em] text-muted">
                <span className="text-accent">
                    {current + 1} / {count}
                </span>
                <span className="sr-only">{top.caption ? `: ${top.caption}` : ""}</span>
            </p>
        </div>
    );
}

// One polaroid-style card: photo with a white-ish frame and the offset shadow.
function PhotoCard({ photo, priority = false }: { photo: AboutPhoto; priority?: boolean }) {
    return (
        <figure className="flex h-full flex-col rounded-sm border border-border bg-surface p-3 shadow-offset">
            <div className="relative flex-1 overflow-hidden">
                <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="288px"
                    priority={priority}
                    className="object-cover"
                />
            </div>
            {/* Caption area at the bottom of the card, like a polaroid */}
            <figcaption className="h-8 pt-2 text-center font-mono text-xs text-muted">
                {photo.caption}
            </figcaption>
        </figure>
    );
}
