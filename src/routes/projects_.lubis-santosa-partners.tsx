import { createFileRoute, Link } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

import { projectBySlug } from "@/lib/constants";
import { pageHead, projectStructuredData, SITE_NAME } from "@/lib/seo";

const project = projectBySlug("lubis-santosa-partners");

const themeStyle: React.CSSProperties & { "--project-accent": string } = {
    "--project-accent": project.theme.accent,
};

const LubisSantosaPage = () => (
    <div
        className="project-page project-page--lubis-santosa-partners"
        style={themeStyle}
    >
        <p className="donation-prompt">
            <span className="donation-prompt-symbol">$</span>
            cat ~/projects/{project.slug}
            <span aria-hidden="true" className="donation-prompt-cursor" />
        </p>

        <section className="project-hero">
            <span aria-hidden="true" className="project-monogram">
                {project.theme.monogram}
            </span>
            <h1 className="project-name">{project.name}</h1>
            <p className="project-kicker">{project.kicker}</p>
        </section>

        <p className="project-description">{project.description}</p>

        <ul className="project-tags">
            {project.tags.map((tag) => (
                <li className="project-tag" key={tag}>
                    {tag}
                </li>
            ))}
        </ul>

        <a
            className="project-visit"
            href={project.destination}
            rel="noreferrer noopener"
            target="_blank"
        >
            {new URL(project.destination).hostname.replace("www.", "")}
            <ExternalLink aria-hidden="true" className="size-4" />
        </a>

        <section className="project-brand">
            <h2 className="project-brand-title">
                <span aria-hidden="true" className="project-brand-hash">
                    #
                </span>
                brand &amp; design
            </h2>
            <div className="project-brand-body">
                <span aria-hidden="true" className="project-swatch" />
                <p className="project-brand-note">
                    Wordmark, typographic system and firm collateral — the
                    write-up lands here.
                </p>
            </div>
        </section>

        <Link className="donation-back-link" to="/projects">
            cd ~/projects
        </Link>
    </div>
);

export const Route = createFileRoute("/projects_/lubis-santosa-partners")({
    component: LubisSantosaPage,
    head: () =>
        pageHead({
            description: project.description,
            path: `/projects/${project.slug}`,
            structuredData: projectStructuredData(project),
            title: `${project.name} · ${SITE_NAME}`,
        }),
});
