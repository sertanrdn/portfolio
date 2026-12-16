'use client'

import { motion } from "framer-motion";
import type { Project } from "../../data/projects";
import { fadeUp } from "../../lib/motion";
import FocusImage from "./FocusImage";
import ProjectLinks from "./ProjectLinks";

type CaseFileProps = {
    project: Project;
    index: number;
};

// One project as a medical "case file": header bar, screenshot, and
// Problem / My part / Result rows (a <dl>, so screen readers read the pairs together).
export default function CaseFile({ project, index }: CaseFileProps) {
    const caseNumber = String(index + 1).padStart(2, "0");
    const rows = [
        { label: "Problem", value: project.problem },
        { label: "My part", value: project.myPart },
        { label: "Result", value: project.result },
    ];

    return (
        <motion.article
            variants={fadeUp()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            aria-labelledby={`${project.id}-title`}
        >
            {/* Header bar: CASE 01 ──────── 2025 · VOLUNTEER · TEAM */}
            <div className="mb-6 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">
                <span className="text-accent">Case {caseNumber}</span>
                <span aria-hidden="true" className="h-0.5 flex-1 bg-rule" />
                <span>
                    {project.year} · {project.type}
                </span>
            </div>

            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12">
                <FocusImage
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="rounded-md border border-border shadow-offset"
                />

                <div className="space-y-6">
                    <h3 id={`${project.id}-title`} className="text-2xl font-bold text-text md:text-3xl">
                        {project.title}
                    </h3>

                    <dl className="space-y-4">
                        {rows.map((row) => (
                            <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-4">
                                <dt className="pt-0.5 font-mono text-xs uppercase tracking-[0.15em] text-muted">
                                    {row.label}
                                </dt>
                                <dd className="text-sm leading-relaxed text-text md:text-base">{row.value}</dd>
                            </div>
                        ))}
                    </dl>

                    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                        {project.tech.map((tech) => (
                            <li
                                key={tech}
                                className="rounded-sm bg-secondary px-2 py-1 font-mono text-xs text-muted"
                            >
                                {tech}
                            </li>
                        ))}
                    </ul>

                    <ProjectLinks project={project} />
                </div>
            </div>
        </motion.article>
    );
}
