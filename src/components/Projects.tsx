'use client'

import { MotionConfig } from "framer-motion";
import { projectsData } from "../data/projects";
import CaseFile from "./projects/CaseFile";
import SectionHeader from "./SectionHeader";

export default function Projects() {
    return (
        // reducedMotion="user": with "reduce motion" on, only fades (no movement).
        <MotionConfig reducedMotion="user">
            <section id="projects" className="relative scroll-mt-20 py-10 md:py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <SectionHeader
                        number={2}
                        label="Projects"
                        title="Selected Work"
                        intro="Real projects with real teams, and what I built in each one."
                    />

                    {/* Each project as a "case file" (see projects/CaseFile.tsx) */}
                    <div className="space-y-24">
                        {projectsData.map((project, index) => (
                            <CaseFile key={project.id} project={project} index={index} />
                        ))}
                    </div>
                </div>
            </section>
        </MotionConfig>
    );
}
