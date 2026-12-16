'use client'

import { MotionConfig } from "framer-motion";
import { projectsData } from "../data/projects";
import CaseFile from "./projects/CaseFile";

export default function Projects() {
    return (
        // reducedMotion="user": with "reduce motion" on, only fades (no movement).
        <MotionConfig reducedMotion="user">
            <section id="projects" className="relative scroll-mt-20 py-10 md:py-20">
                <div className="mx-auto max-w-6xl px-6">
                    {/* Section header */}
                    <div className="mb-16 mx-auto max-w-2xl text-center">
                        <p className="mb-2 text-sm font-bold tracking-widest text-accent">
                            PROJECTS
                        </p>
                        <h2 className="mb-4 text-3xl font-bold md:text-4xl">
                            Selected Work
                        </h2>
                        <p className="text-muted">
                            Real projects with real teams, and what I built in each one.
                        </p>
                    </div>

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
