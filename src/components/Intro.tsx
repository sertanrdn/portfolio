'use client'

import { motion, MotionConfig } from "framer-motion";
import { fadeUp } from "../lib/motion";
import HeroBackground from "./HeroBackground";
import EyeChart from "./hero/EyeChart";
import HeroActions from "./hero/HeroActions";

// Hero styled like an eye test chart (see hero/EyeChart.tsx), then the buttons.
export default function Intro() {
    return (
        // reducedMotion="user": with "reduce motion" on, Framer Motion skips the
        // movement and only fades.
        <MotionConfig reducedMotion="user">
            {/* relative + isolate: keeps HeroBackground inside this section and behind its content.
                The hero starts at the top of the page (behind the navbar); pt-16 = navbar height. */}
            <section
                id="intro"
                className="relative isolate min-h-screen pt-16 flex items-center border-b-2 border-rule"
            >
                <HeroBackground />
                <div className="max-w-6xl mx-auto px-4 py-12 w-full space-y-10 md:space-y-12">
                    <EyeChart />
                    {/* Appears after the last chart line */}
                    <motion.div variants={fadeUp(0.7)} initial="hidden" animate="visible">
                        <HeroActions />
                    </motion.div>
                </div>
            </section>
        </MotionConfig>
    );
}
