import { createFileRoute } from "@tanstack/react-router";

import { avatarURL, CVURL, links } from "@/lib/constants";

const App = () => (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 px-6 py-16 md:gap-8">
        <p className="home-prompt">
            <span className="donation-prompt-symbol">➜</span> cd ~/
            <span className="donation-prompt-cursor" aria-hidden="true" />
        </p>
        <img
            alt="Foto Profil"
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
                        alt={lo.logo}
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
            <a className="home-link-card" href="/projects">
                📁 Projects
            </a>
            <a className="home-link-card" href="/my-tools">
                🛠️ My tools
            </a>
            <a className="home-link-card" href="/donate">
                ☕ Buy me a coffee
            </a>
        </nav>
    </div>
);

export const Route = createFileRoute("/")({
    component: App,
});
