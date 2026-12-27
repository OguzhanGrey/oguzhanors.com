import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Project } from "@/types/content";
import { formatMonth } from "@/lib/utils";

export function ProjectRow({ project }: { project: Project }) {
    return (
        <Link
            href={`/projects/${project.slug}`}
            className="group grid gap-x-10 gap-y-3 border-t border-white/10 py-8 md:grid-cols-[11rem_1fr] rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
            <div className="text-sm text-white/60">
                <p>{project.period ?? formatMonth(project.date)}</p>
                {project.role && <p className="mt-1 text-white/80">{project.role}</p>}
            </div>
            <div>
                <h3 className="flex items-start justify-between gap-4 text-xl font-semibold text-white md:text-2xl">
                    <span className="transition-colors group-hover:text-accent">{project.title}</span>
                    <ArrowRight className="mt-1.5 h-5 w-5 shrink-0 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-accent" />
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-white/70">{project.description}</p>
                {project.tags && <p className="mt-4 text-sm text-white/60">{project.tags.join(" · ")}</p>}
            </div>
        </Link>
    );
}
