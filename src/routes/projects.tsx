import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import type { Project } from "@/lib/constants";
import { PROJECTS, PROJECTS_PAGE } from "@/lib/constants";

interface ProjectRowProps {
    index: number;
    project: Project;
}

const ProjectRow = ({ index, project }: ProjectRowProps) => (
    <li>
        <a
            className="projects-row"
            href={project.url}
            rel="noreferrer noopener"
            style={{ animationDelay: `${index * 45}ms` }}
            target="_blank"
        >
            <span aria-hidden="true" className="projects-index">
                {String(index + 1).padStart(2, "0")}
            </span>
            <span className="projects-name">{project.name}</span>
            <span className="projects-meta">
                {/* Host only — protocol and a leading `www.` read as noise. */}
                {new URL(project.url).hostname.replace("www.", "")}
                <ExternalLink aria-hidden="true" className="size-3.5" />
            </span>
        </a>
    </li>
);

const ProjectsPage = () => (
    <div className="flex w-full flex-col items-center px-5 pt-12 pb-20 md:pt-20">
        <p className="donation-prompt">
            <span className="donation-prompt-symbol">$</span>
            {PROJECTS_PAGE.headline}
            <span aria-hidden="true" className="donation-prompt-cursor" />
        </p>

        <h1 className="donation-headline">projects</h1>
        <p className="donation-tagline">{PROJECTS_PAGE.tagline}</p>

        <ul className="projects-list">
            {PROJECTS.map((project, index) => (
                <ProjectRow
                    index={index}
                    key={project.name}
                    project={project}
                />
            ))}
        </ul>

        <p className="donation-footnote">
            {PROJECTS.length} projects, each one shipped.
        </p>

        <Link className="donation-back-link" to="/">
            {PROJECTS_PAGE.backLabel}
        </Link>
    </div>
);

export const Route = createFileRoute("/projects")({
    component: ProjectsPage,
    head: () => ({
        meta: [
            { title: "Projects · Rayhan Hamada" },
            {
                content:
                    "Software projects built and shipped by Rayhan Hamada.",
                name: "description",
            },
        ],
    }),
});
