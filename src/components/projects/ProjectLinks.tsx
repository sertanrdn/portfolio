import { ArrowUpRight } from "lucide-react";
import type { Project } from "../../data/projects";

const linkClass = `
    inline-flex items-center gap-1 font-medium text-text underline decoration-accent-deco
    decoration-2 underline-offset-4 transition-colors hover:text-accent
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent
    focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm
`;

// "Live ↗" and "Code ↗" links (open in a new tab), plus an optional note.
export default function ProjectLinks({ project }: { project: Project }) {
    return (
        <div className="space-y-2">
            <div className="flex flex-wrap gap-6 text-sm">
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Live
                    <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only">: {project.title} (opens in a new tab)</span>
                </a>
                <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    Code
                    <ArrowUpRight size={16} aria-hidden="true" />
                    <span className="sr-only">: {project.title} on GitHub (opens in a new tab)</span>
                </a>
            </div>
            {project.note && <p className="text-xs text-muted">{project.note}</p>}
        </div>
    );
}
