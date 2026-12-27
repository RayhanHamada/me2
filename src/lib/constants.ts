// Donation channels — replace PLACEHOLDER values before deploying.

export const links = [
    {
        link: "https://github.com/RayhanHamada",
        logo: "github/github-original",
        name: "GitHub",
    },
    {
        link: "https://www.linkedin.com/in/muhammad-rayhan-hamada-budiman-033021194/",
        logo: "linkedin/linkedin-original",
        name: "LinkedIn",
    },
].map((e) => ({
    ...e,
    logo: `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${e.logo}.svg`,
}));

export const CVURL =
    "https://1drv.ms/b/c/f11c1b7853061089/ESgzleqbZT1KogRIVAJc6tIBhEtLtBX2qw875pkns8PQpg?e=atlkiw";

export const markdownResumeURL =
    "https://raw.githubusercontent.com/RayhanHamada/me/main/packages/resume/readme.md";

export const avatarURL = "https://avatars.githubusercontent.com/u/40117807?v=4";

export const cvEmbedURL =
    "https://1drv.ms/b/c/f11c1b7853061089/IQQoM5Xqm2U9SqIESFQCXOrSARl3GEf7-Y0FvKjx3wrxFcQ";

export interface LinkChannel {
    kind: "link";
    name: string;
    url: string;
    blurb: string;
}

export interface EmbeddedChannel {
    kind: "embed";
    name: string;
    /** Third-party payment widget URL, rendered inline in the channel grid. */
    src: string;
}

export interface AddressChannel {
    kind: "address";
    name: string;
    symbol: "BTC" | "ETH" | "SOL";
    glyph: string;
    address: string;
    blurb: string;
}

export type DonationChannel = LinkChannel | EmbeddedChannel | AddressChannel;

export const DONATION_CHANNELS: DonationChannel[] = [
    {
        blurb: "Recurring support, right where the code lives",
        kind: "link",
        name: "GitHub Sponsors",
        url: "https://github.com/sponsors/RayhanHamada",
    },
    {
        blurb: "Buy me a coffee, no account needed",
        kind: "link",
        name: "Ko-fi",
        url: "https://ko-fi.com/J3J13V9O7",
    },
    {
        address: "bc1qyqg8yz8jansp7kt2t8r8h6gwyah8m3swmffs3w",
        blurb: "The original. On-chain, no middlemen",
        glyph: "₿",
        kind: "address",
        name: "Bitcoin",
        symbol: "BTC",
    },
    {
        address: "0xEe2CfF2fD2EF405348cdA75B48CE9090634e8A0F",
        blurb: "Funds my gas bill, among other things",
        glyph: "Ξ",
        kind: "address",
        name: "Ethereum",
        symbol: "ETH",
    },
    {
        address: "59pg2v1jbtxY1JhGobp2z9Tizf8KNmc2czkcqWSXEykC",
        blurb: "Fast and cheap, straight to my wallet",
        glyph: "◎",
        kind: "address",
        name: "Solana",
        symbol: "SOL",
    },
];

export const DONATE_PAGE = {
    backLabel: "cd ~/",
    headline: "~/donate",
    tagline: "Be the reason I say “fuck it, we ball.”",
};

// Development tools — hardcoded by design. Edit freely, nothing else reads this.

/** Where a tool link points: at the tool's source repository or at its own page. */
export type ToolLinkKind = "repo" | "page";

/** The single destination a tool is linked to. */
export interface ToolLink {
    kind: ToolLinkKind;
    url: string;
}

export interface Tool {
    description: string;
    /** Single emoji shown in the card's icon badge. */
    glyph: string;
    link: ToolLink;
    name: string;
}

/** A Tool Category: a named group of tools that belong together. */
export interface ToolCategory {
    name: string;
    tools: Tool[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
    {
        name: "Editors & Terminal",
        tools: [
            {
                description: "Daily driver for TypeScript and React work.",
                glyph: "🔵",
                link: {
                    kind: "page",
                    url: "https://code.visualstudio.com",
                },
                name: "VS Code",
            },
            {
                description: "Detachable sessions that survive every ssh drop.",
                glyph: "🧩",
                link: {
                    kind: "repo",
                    url: "https://github.com/tmux/tmux",
                },
                name: "tmux",
            },
        ],
    },
    {
        name: "Languages & Runtime",
        tools: [
            {
                description: "One runtime for packages, bundling, and tests.",
                glyph: "🥟",
                link: {
                    kind: "page",
                    url: "https://bun.sh",
                },
                name: "Bun",
            },
            {
                description: "The runtime everything else runs on.",
                glyph: "🟢",
                link: {
                    kind: "page",
                    url: "https://nodejs.org",
                },
                name: "Node.js",
            },
            {
                description: "Types that catch bugs before runtime.",
                glyph: "🔷",
                link: {
                    kind: "page",
                    url: "https://www.typescriptlang.org",
                },
                name: "TypeScript",
            },
        ],
    },
    {
        name: "Frontend & Styling",
        tools: [
            {
                description: "Component model for everything I ship.",
                glyph: "⚛️",
                link: {
                    kind: "page",
                    url: "https://react.dev",
                },
                name: "React",
            },
            {
                description: "Router, Query, Start — typed end to end.",
                glyph: "🧭",
                link: {
                    kind: "page",
                    url: "https://tanstack.com",
                },
                name: "TanStack",
            },
            {
                description: "Utility-first CSS without the bikeshedding.",
                glyph: "🎨",
                link: {
                    kind: "page",
                    url: "https://tailwindcss.com",
                },
                name: "Tailwind CSS",
            },
        ],
    },
    {
        name: "Build & Testing",
        tools: [
            {
                description: "Instant dev server, fast production builds.",
                glyph: "⚡",
                link: {
                    kind: "page",
                    url: "https://vite.dev",
                },
                name: "Vite",
            },
            {
                description: "Unit tests sharing the same Vite config.",
                glyph: "🧪",
                link: {
                    kind: "page",
                    url: "https://vitest.dev",
                },
                name: "Vitest",
            },
            {
                description: "End-to-end browser tests that rarely flake.",
                glyph: "🎭",
                link: {
                    kind: "page",
                    url: "https://playwright.dev",
                },
                name: "Playwright",
            },
        ],
    },
    {
        name: "Data & Databases",
        tools: [
            {
                description: "The default database for anything serious.",
                glyph: "🐘",
                link: {
                    kind: "page",
                    url: "https://www.postgresql.org",
                },
                name: "PostgreSQL",
            },
            {
                description: "Type-safe SQL with zero magic.",
                glyph: "💧",
                link: {
                    kind: "page",
                    url: "https://orm.drizzle.team",
                },
                name: "Drizzle ORM",
            },
        ],
    },
    {
        name: "Infrastructure",
        tools: [
            {
                description: "Reproducible environments everywhere.",
                glyph: "🐳",
                link: {
                    kind: "page",
                    url: "https://www.docker.com",
                },
                name: "Docker",
            },
            {
                description: "Edge compute, storage, and deploys.",
                glyph: "☁️",
                link: {
                    kind: "page",
                    url: "https://workers.cloudflare.com",
                },
                name: "Cloudflare Workers",
            },
        ],
    },
    {
        name: "Version Control",
        tools: [
            {
                description: "Branch, rebase, bisect — the safety net.",
                glyph: "🌳",
                link: {
                    kind: "page",
                    url: "https://git-scm.com",
                },
                name: "Git",
            },
            {
                description: "Code, reviews, CI, and issues in one place.",
                glyph: "🐙",
                link: {
                    kind: "page",
                    url: "https://github.com/RayhanHamada",
                },
                name: "GitHub",
            },
        ],
    },
];

export const TOOLS_PAGE = {
    backLabel: "cd ~/",
    headline: "ls ~/tools",
    tagline: "The stack I reach for every day.",
};

// Projects — hardcoded by design. Edit freely, nothing else reads this.

/** URL segment for a project's own page. */
export type ProjectSlug =
    | "djavacoal-indonesia"
    | "ifocus-mobile"
    | "lubis-santosa-partners"
    | "nusa-data-marketplace"
    | "teman-bumil";

export interface ProjectTheme {
    /** Accent colour that themes the project's own page. */
    accent: string;
    /** Two-or-three letter monogram standing in as the project's wordmark. */
    monogram: string;
}

export interface Project {
    name: string;
    /** Path segment for the project's own page. */
    slug: ProjectSlug;
    /** One-line category shown under the project name. */
    kicker: string;
    description: string;
    tags: string[];
    theme: ProjectTheme;
    /** Public destination where the project can be seen. */
    destination: string;
    /** Placeholder copy describing the brand and design material. */
    brandNote: string;
}

export const PROJECTS: Project[] = [
    {
        description:
            "Company profile website for CV Djavacoal Indonesia, a coconut shisha and BBQ charcoal briquette manufacturer and exporter. Built through Nirmadinata with an admin dashboard for the site's data and content, plus SEO groundwork on the company's pages.",
        destination: "https://djavacoal.com",
        kicker: "Company profile website",
        name: "Djavacoal Indonesia",
        slug: "djavacoal-indonesia",
        brandNote:
            "Wordmark, palette and product shots for the charcoal line — the write-up lands here.",
        tags: ["Company profile", "Admin dashboard", "SEO"],
        theme: { accent: "#f97316", monogram: "DI" },
    },
    {
        description:
            "Website for Lubis Santosa & Partners, an Indonesian law firm founded in 1986. The site presents the firm's practice groups, its partners and associates, and its publications.",
        destination: "https://www.lsmlaw.co.id",
        kicker: "Law firm website",
        name: "Lubis Santosa & Partners Law Firm Website",
        slug: "lubis-santosa-partners",
        brandNote:
            "Wordmark, typographic system and firm collateral — the write-up lands here.",
        tags: ["Company profile"],
        theme: { accent: "#c9a227", monogram: "LSM" },
    },
    {
        description:
            "Mobile app for Dexa's field force, letting medical representatives track and maintain medical product catalogues. Frontend work in React Native at PT GUE Ecosystem, including tracing and fixing critical issues on production devices.",
        destination:
            "https://play.google.com/store/apps/details?id=com.ifocus.android",
        kicker: "Field-force mobile app",
        name: "iFocus Mobile",
        slug: "ifocus-mobile",
        brandNote:
            "App icon, catalogue screens and field-force flows — the write-up lands here.",
        tags: ["React Native", "Frontend", "Production support"],
        theme: { accent: "#e11d48", monogram: "iF" },
    },
    {
        description:
            "Platform of pregnancy information and community for expecting parents. Worked across the backend and frontend in Golang and TypeScript, sliced the UI designs into React, and helped launch Teman Bumil Website 1.0, used by thousands of parents.",
        destination: "https://www.temanbumil.com",
        kicker: "Pregnancy & parenting platform",
        name: "Teman Bumil",
        slug: "teman-bumil",
        brandNote:
            "Illustration set, content templates and campaign screens — the write-up lands here.",
        tags: ["Golang", "TypeScript", "React"],
        theme: { accent: "#ec4899", monogram: "TB" },
    },
    {
        description:
            "Indonesia's first multi-industry data marketplace, where organisations source and transact datasets. Shipped features in Nuxt 2, Vue and TypeScript, and integrated the marketplace with its existing REST API services.",
        destination: "https://akarintidata.com",
        kicker: "Data marketplace",
        name: "Nusa Data Marketplace",
        slug: "nusa-data-marketplace",
        brandNote:
            "Product UI, data-visualisation language and deck system — the write-up lands here.",
        tags: ["Nuxt 2", "Vue", "TypeScript", "REST API"],
        theme: { accent: "#0ea5e9", monogram: "ND" },
    },
];

export const PROJECTS_PAGE = {
    backLabel: "cd ~/",
    headline: "ls ~/projects",
    tagline: "Things I've built and shipped.",
};

/** The project behind a slug. Each project template passes its own literal slug. */
export const projectBySlug = (slug: ProjectSlug): Project => {
    const project = PROJECTS.find((candidate) => candidate.slug === slug);

    if (!project) {
        throw new Error(`No project for slug "${slug}".`);
    }

    return project;
};
