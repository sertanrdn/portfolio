import Reveal from "./Reveal";

type SectionHeaderProps = {
    // Section number, shown as "01 / ABOUT"
    number: number;
    label: string;
    title: string;
    intro?: string;
};

// Shared header for all sections:
//   01 / ABOUT ──────────────────
//   Title
//   Optional intro text
// Same style as the case file bar in projects/CaseFile.tsx. Fades in when scrolled into view.
export default function SectionHeader({ number, label, title, intro }: SectionHeaderProps) {
    return (
        <Reveal className="mb-12 md:mb-16">
            <header className="text-left">
                <div className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em]">
                    <span className="text-accent">
                        {String(number).padStart(2, "0")} / {label}
                    </span>
                    <span aria-hidden="true" className="h-0.5 flex-1 bg-rule" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-text md:text-5xl">{title}</h2>
                {intro && <p className="mt-4 max-w-2xl text-muted md:text-lg">{intro}</p>}
            </header>
        </Reveal>
    );
}
