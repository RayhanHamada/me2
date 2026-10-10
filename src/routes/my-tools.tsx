import { createFileRoute, Link } from "@tanstack/react-router";
import { GitBranch, Globe } from "lucide-react";

import type { Tool } from "@/lib/constants";
import { TOOL_CATEGORIES, TOOLS_PAGE } from "@/lib/constants";
import { pageHead, SITE_NAME } from "@/lib/seo";

const TOOLS_DESCRIPTION =
    "The development tools and stack Rayhan Hamada reaches for every day, from React and TanStack to Postgres, Docker and Cloudflare Workers.";

/** Strip protocol and a leading `www.` so the link reads like a path. */
const hostOf = (url: string) => new URL(url).hostname.replace("www.", "");

const TOTAL_TOOLS = TOOL_CATEGORIES.reduce(
    (count, category) => count + category.tools.length,
    0
);

/** Cumulative tool counts, so the entrance stagger runs across categories. */
const CATEGORY_STARTS = TOOL_CATEGORIES.map((_, categoryIndex) =>
    TOOL_CATEGORIES.slice(0, categoryIndex).reduce(
        (count, category) => count + category.tools.length,
        0
    )
);

interface ToolCardProps {
    index: number;
    tool: Tool;
}

const ToolCard = ({ index, tool }: ToolCardProps) => (
    <a
        className="tools-card"
        href={tool.link.url}
        rel="noreferrer noopener"
        style={{ animationDelay: `${index * 45}ms` }}
        target="_blank"
    >
        <span aria-hidden="true" className="tools-card-icon">
            {tool.glyph}
        </span>
        <span className="tools-card-body">
            <span className="tools-card-name">{tool.name}</span>
            <span className="tools-card-desc">{tool.description}</span>
            <span className="tools-card-meta">
                {tool.link.kind === "repo" ? (
                    <GitBranch aria-hidden="true" className="size-3.5" />
                ) : (
                    <Globe aria-hidden="true" className="size-3.5" />
                )}
                {hostOf(tool.link.url)}
            </span>
        </span>
    </a>
);

const MyToolsPage = () => (
    <div className="flex w-full flex-col items-center px-5 pt-12 pb-20 md:pt-20">
        <p className="donation-prompt">
            <span className="donation-prompt-symbol">$</span>
            {TOOLS_PAGE.headline}
            <span aria-hidden="true" className="donation-prompt-cursor" />
        </p>

        <h1 className="donation-headline">my tools</h1>
        <p className="donation-tagline">{TOOLS_PAGE.tagline}</p>

        <div className="tools-categories">
            {TOOL_CATEGORIES.map((category, categoryIndex) => (
                <section key={category.name}>
                    <h2 className="tools-category-title">
                        <span
                            aria-hidden="true"
                            className="tools-category-hash"
                        >
                            #
                        </span>
                        {category.name}
                    </h2>
                    <div className="tools-grid">
                        {category.tools.map((tool, toolIndex) => (
                            <ToolCard
                                index={
                                    CATEGORY_STARTS[categoryIndex] + toolIndex
                                }
                                key={tool.name}
                                tool={tool}
                            />
                        ))}
                    </div>
                </section>
            ))}
        </div>

        <p className="donation-footnote">
            {TOTAL_TOOLS} tools, each one earned its place.
        </p>

        <Link className="donation-back-link" to="/">
            {TOOLS_PAGE.backLabel}
        </Link>
    </div>
);

export const Route = createFileRoute("/my-tools")({
    component: MyToolsPage,
    head: () =>
        pageHead({
            description: TOOLS_DESCRIPTION,
            path: "/my-tools",
            title: `Tools I Use · ${SITE_NAME}`,
        }),
});
