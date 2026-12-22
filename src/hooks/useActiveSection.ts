import { useEffect, useState } from "react";

// Where the "reading line" is, as a part of the screen height from the top.
const READING_LINE = 0.35;

// Returns the id of the section the visitor is reading, for the navbar highlight.
// Rule: the active section is the last one whose top has passed a line at 35%
// of the screen. This works for sections of any height (tall ones too).
// - Above all sections (in the hero): "intro", so no nav link is highlighted.
// - Scrolled to the very bottom: the last section (e.g. a short Contact
//   section may never reach the line).
export function useActiveSection(sectionIds: string[]) {
    const [activeId, setActiveId] = useState<string>("intro");

    useEffect(() => {
        let frame = 0;

        const update = () => {
            const sections = sectionIds
                .map((id) => document.getElementById(id))
                .filter((section): section is HTMLElement => section !== null);
            if (sections.length === 0) return;

            const line = window.innerHeight * READING_LINE;
            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

            let active = "intro";
            if (atBottom) {
                active = sections[sections.length - 1].id;
            } else {
                for (const section of sections) {
                    if (section.getBoundingClientRect().top <= line) {
                        active = section.id;
                    }
                }
            }

            // React skips the re-render when the value is the same.
            setActiveId(active);
        };

        // At most one update per frame while scrolling.
        const onScroll = () => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(update);
        };

        update(); // e.g. after a reload halfway down the page
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [sectionIds]);

    return activeId;
}
