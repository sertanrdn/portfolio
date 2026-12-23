'use client'

import { motion } from "framer-motion";
import { fadeUp } from "../lib/motion";

type RevealProps = {
    children: React.ReactNode;
    // Seconds to wait before this block appears (for a small stagger)
    delay?: number;
    className?: string;
};

// Fades in and slides up a little, once, when the content scrolls into view.
// With "reduce motion" on, it only fades (see MotionProvider.tsx).
// A client component, so the sections that use it can stay server components.
export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
    return (
        <motion.div
            variants={fadeUp(delay)}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
