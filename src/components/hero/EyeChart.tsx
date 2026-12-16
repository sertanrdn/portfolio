'use client'

import { motion, type Variants } from "framer-motion";
import { introData } from "../../data/intro";
import { fadeUp } from "../../lib/motion";

// The lines appear one after another, like reading a chart from top to bottom.
const chart: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

// Hero styled like an eye test chart: every line is smaller than the one above.
// The acuity numbers (20/200 etc.) are decoration, so screen readers skip them.
export default function EyeChart() {
    const { name, initials, description, location, status } = introData;

    return (
        <motion.div
            variants={chart}
            initial="hidden"
            animate="visible"
            className="text-center space-y-6 md:space-y-8"
        >
            <ChartLine acuity="20/200">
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

            <ChartLine acuity="20/100">
                <h1 className="text-4xl md:text-6xl font-bold uppercase text-text tracking-[0.12em]">
                    {name}
                </h1>
            </ChartLine>

            <ChartLine acuity="20/40">
                <p className="mx-auto max-w-2xl text-base leading-relaxed text-muted md:text-xl">
                    {description}
                </p>
            </ChartLine>

            <ChartLine acuity="20/20">
                <p className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-sm uppercase tracking-[0.2em] text-muted">
                    <span>{location}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-2">
                        <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent-deco" />
                        {status}
                    </span>
                </p>
            </ChartLine>
        </motion.div>
    );
}

// One line of the chart. On desktop: [empty | content | acuity number],
// so the number sits in its own column and never overlaps the text.
function ChartLine({ acuity, children }: { acuity: string; children: React.ReactNode }) {
    return (
        <motion.div
            variants={fadeUp()}
            className="grid grid-cols-1 items-center md:grid-cols-[4rem_1fr_4rem]"
        >
            <span className="hidden md:block" />
            <div>{children}</div>
            <span
                aria-hidden="true"
                className="hidden text-right font-mono text-xs text-muted md:block"
            >
                {acuity}
            </span>
        </motion.div>
    );
}
