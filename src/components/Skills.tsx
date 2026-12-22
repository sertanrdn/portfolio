'use client'

import { skillsData } from "../data/skills";
import { skillIcons } from "../data/skillIcons";
import Image from "next/image";
import { motion } from "framer-motion";
import { skillsContainer, skillsCard, skillsPill } from "../lib/motion";
import SectionHeader from "./SectionHeader";

export default function Skills() {
    const blackIcons = [
        "Next.js",
        "Express.js",
        "GitHub",
        "CodePen",
        "Drizzle",
        "Render"
    ];

    return (
        <section
            id="skills"
            className="relative scroll-mt-20 py-10 md:py-20"
        >
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeader number={3} label="Skills" title="Technologies I have worked with" />
                {/* Skills grid */}
                <motion.div 
                    variants={skillsContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                >
                    {skillsData.map((group) => (
                        <motion.div
                            variants={skillsCard}
                            key={group.category}
                            // Hard offset shadow on hover; the card "lifts" a little
                            className="rounded-md border border-border bg-surface p-6
                                transition-[translate,box-shadow] duration-150
                                hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-offset
                            "
                        >
                            {/* Small mono label, same style as the section headers */}
                            <h3 className="mb-5 font-mono text-xs font-normal uppercase tracking-[0.2em] text-accent">
                                {group.category}
                            </h3>
                            <motion.ul
                                variants={skillsContainer}
                                className="flex flex-wrap gap-2"
                            >
                                {group.items.map((skill) => (
                                    <motion.li
                                        variants={skillsPill}
                                        key={skill}
                                        className="flex items-center gap-2 rounded-md border border-border
                                            bg-secondary px-3 py-1 text-sm text-text
                                        "
                                    >
                                        {skillIcons[skill] && (
                                            <Image
                                                src={skillIcons[skill]}
                                                alt=""
                                                aria-hidden="true"
                                                width={16}
                                                height={16}
                                                className={`h-4 w-4 shrink-0 object-contain
                                                    ${blackIcons.includes(skill) ? 'dark:invert' : ''}
                                                `}
                                            />
                                        )}
                                        <span>{skill}</span>
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}