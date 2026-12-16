import { ArrowDown } from "lucide-react";
import { introData } from "../../data/intro";

type HeroActionsProps = {
    align?: "center" | "start";
};

const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg";

// The two hero buttons: "See the work" (main) and "CV" (downloads the PDF).
export default function HeroActions({ align = "center" }: HeroActionsProps) {
    const { primaryCta, cvCta } = introData;

    return (
        <div
            className={`flex flex-wrap items-center gap-4 ${
                align === "center" ? "justify-center" : "justify-center md:justify-start"
            }`}
        >
            {/* Hard offset shadow; on hover the button "lifts" and the shadow grows */}
            <a
                href={primaryCta.href}
                className={`
                    inline-flex items-center justify-center rounded-md bg-primary px-6 py-3
                    font-medium text-primary-fg shadow-offset
                    transition-[translate,box-shadow] duration-150
                    hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-offset-lg
                    active:translate-x-0 active:translate-y-0 active:shadow-offset-sm
                    ${focusRing}
                `}
            >
                {primaryCta.label}
            </a>
            <a
                href={cvCta.href}
                download
                aria-label="Download CV"
                className={`
                    inline-flex items-center justify-center gap-2 rounded-md border border-border
                    bg-secondary px-6 py-3 font-medium text-text
                    transition-colors duration-150 hover:border-accent hover:text-accent
                    ${focusRing}
                `}
            >
                {cvCta.label}
                <ArrowDown size={16} aria-hidden="true" />
            </a>
        </div>
    );
}
