import { introData } from "../../data/intro";

// The hero button: "See the work". (The CV download is in the navbar, always visible.)
export default function HeroActions() {
    const { primaryCta } = introData;

    return (
        <div className="flex justify-center">
            {/* Hard offset shadow; on hover the button "lifts" and the shadow grows */}
            <a
                href={primaryCta.href}
                className="
                    inline-flex items-center justify-center rounded-md bg-primary px-6 py-3
                    font-medium text-primary-fg shadow-offset
                    transition-[translate,box-shadow] duration-150
                    hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-offset-lg
                    active:translate-x-0 active:translate-y-0 active:shadow-offset-sm
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
                    focus-visible:ring-offset-2 focus-visible:ring-offset-bg
                "
            >
                {primaryCta.label}
            </a>
        </div>
    );
}
