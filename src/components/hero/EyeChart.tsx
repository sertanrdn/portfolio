import { introData } from "../../data/intro";

// The lines appear one after another (0.15s apart), like reading a chart from
// top to bottom (CSS class .hero-rise in globals.css). Written out in full,
// because Tailwind only creates classes it can find as complete text.
const LINE_DELAYS = [
    "[animation-delay:0ms]",
    "[animation-delay:150ms]",
    "[animation-delay:300ms]",
    "[animation-delay:450ms]",
];

// Hero styled like an eye test chart: every line is smaller than the one above.
// The acuity numbers (20/200 etc.) are decoration, so screen readers skip them.
export default function EyeChart() {
    const { name, initials, description, location, status } = introData;

    return (
        <div className="text-center space-y-6 md:space-y-8">
            <ChartLine acuity="20/200" index={0}>
                {/* Decoration only: the real name is in the h1 below */}
                <p
                    aria-hidden="true"
                    className="
                        font-heading font-bold leading-none text-text
                        tracking-[0.3em] -mr-[0.3em]
                        text-7xl md:text-[9rem]
                    "
                >
                    {initials}
                </p>
            </ChartLine>

            <ChartLine acuity="20/100" index={1}>
                <h1 className="text-4xl md:text-6xl font-bold uppercase text-text tracking-[0.12em]">
                    {name}
                </h1>
            </ChartLine>

            <ChartLine acuity="20/40" index={2}>
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-xl">
                    {description}
                </p>
            </ChartLine>

            <ChartLine acuity="20/20" index={3}>
                <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-sm uppercase tracking-[0.2em] text-muted">
                    <span>{location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-2">
                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-deco" />
                        {status}
                    </span>
                </p>
            </ChartLine>
        </div>
    );
}

type ChartLineProps = {
    acuity: string;
    // Position from the top (0 = first line), used for the reveal delay
    index: number;
    children: React.ReactNode;
};

// One line of the chart. On desktop: [empty | content | acuity number],
// so the number sits in its own column and never overlaps the text.
function ChartLine({ acuity, index, children }: ChartLineProps) {
    return (
        <div
            className={`hero-rise ${LINE_DELAYS[index]} grid grid-cols-1 items-center md:grid-cols-[4rem_1fr_4rem]`}
        >
            <span className="hidden md:block" />
            <div>{children}</div>
            <span
                aria-hidden="true"
                className="hidden text-right font-mono text-xs text-muted md:block"
            >
                {acuity}
            </span>
        </div>
    );
}
