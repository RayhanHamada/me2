import { createFileRoute, Link } from "@tanstack/react-router";

import { avatarURL, CVURL, links } from "@/lib/constants";
import {
    pageHead,
    profileStructuredData,
    SITE_DESCRIPTION,
    SITE_TITLE,
} from "@/lib/seo";

const App = () => (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 px-6 py-16 md:gap-8">
        <p className="home-prompt">
            <span className="donation-prompt-symbol">➜</span> cd ~/
            <span className="donation-prompt-cursor" aria-hidden="true" />
        </p>
        <img
            alt="Muhammad Rayhan Hamada Budiman"
            className="home-avatar"
            height="200"
            src={avatarURL}
            width="200"
        />
        <div className="flex flex-col items-center gap-1 text-center">
            <h1 className="home-name">Rayhan Hamada</h1>
            <p className="home-roles"> Software Engineer</p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-3">
            {links.map((lo) => (
                <a
                    className="home-icon-card"
                    href={lo.link}
                    key={lo.link}
                    rel="noreferrer noopener"
                    target="_blank"
                >
                    <img
                        alt={lo.name}
                        className="size-6 md:size-7"
                        height="25"
                        src={lo.logo}
                        width="25"
                    />
                </a>
            ))}
            <a
                className="home-link-card"
                href={CVURL}
                rel="noreferrer noopener"
                target="_blank"
            >
                My CV
            </a>
            <Link className="home-link-card" to="/projects">
                📁 Projects
            </Link>
            <Link className="home-link-card" to="/my-tools">
                🛠️ My tools
            </Link>
            <Link className="home-link-card" to="/donate">
                ☕ Buy me a coffee
            </Link>
        </nav>
    </div>
);

export const Route = createFileRoute("/")({
    component: App,
    head: () =>
        pageHead({
            description: SITE_DESCRIPTION,
            path: "/",
            structuredData: profileStructuredData(),
            title: SITE_TITLE,
        }),
});
