// Editable site content lives in `src/data/site.json`; this module validates
// it into typed exports at build time so the pages never read raw JSON shapes.

import siteData from "@/data/site.json";

const isRecord = (value: unknown): value is Record<string, unknown> =>
    typeof value === "object" && value !== null;

const readString = (value: unknown, key: string): string => {
    if (!isRecord(value) || typeof value[key] !== "string") {
        throw new Error(`site.json: expected "${key}" to be a string.`);
    }

    const field = value[key];
    if (typeof field !== "string") {
        throw new TypeError(`site.json: expected "${key}" to be a string.`);
    }

    return field;
};

const readNumber = (value: unknown, key: string): number => {
    if (!isRecord(value) || typeof value[key] !== "number") {
        throw new Error(`site.json: expected "${key}" to be a number.`);
    }

    const field = value[key];
    if (typeof field !== "number") {
        throw new TypeError(`site.json: expected "${key}" to be a number.`);
    }

    return field;
};

const readStringArray = (value: unknown, key: string): string[] => {
    if (!isRecord(value) || !Array.isArray(value[key])) {
        throw new Error(`site.json: expected "${key}" to be an array.`);
    }

    const field = value[key];
    if (
        !Array.isArray(field) ||
        !field.every((item) => typeof item === "string")
    ) {
        throw new Error(`site.json: expected "${key}" to be a string array.`);
    }

    return field;
};

const readObjectArray = (value: unknown, key: string): unknown[] => {
    if (!isRecord(value) || !Array.isArray(value[key])) {
        throw new Error(`site.json: expected "${key}" to be an array.`);
    }

    const field = value[key];
    if (!Array.isArray(field)) {
        throw new TypeError(`site.json: expected "${key}" to be an array.`);
    }

    return field;
};

export interface SiteConfig {
    description: string;
    fullName: string;
    language: string;
    locale: string;
    name: string;
    notFoundDescription: string;
    notFoundTitle: string;
    ogImage: string;
    ogImageHeight: number;
    ogImageWidth: number;
    role: string;
    themeColor: string;
    url: string;
}

export interface SocialLink {
    link: string;
    logo: string;
    name: string;
}

export interface PageCopy {
    backLabel: string;
    headline: string;
    tagline: string;
}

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

export type AddressSymbol = "BTC" | "ETH" | "SOL";

export interface AddressChannel {
    kind: "address";
    name: string;
    symbol: AddressSymbol;
    glyph: string;
    address: string;
    blurb: string;
}

export type DonationChannel = LinkChannel | EmbeddedChannel | AddressChannel;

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

export interface ProjectTheme {
    /** Accent colour that themes the project's own page. */
    accent: string;
    /** Two-or-three letter monogram standing in as the project's wordmark. */
    monogram: string;
}

export interface Project {
    name: string;
    /** Path segment for the project's own page. */
    slug: string;
    /** One-line category shown under the project name. */
    kicker: string;
    description: string;
    tags: string[];
    theme: ProjectTheme;
    /** Public destination where the project can be seen. */
    destination: string;
    /** Copy describing the brand and design material. */
    brandNote: string;
}

const readSiteConfig = (value: unknown): SiteConfig => ({
    description: readString(value, "description"),
    fullName: readString(value, "fullName"),
    language: readString(value, "language"),
    locale: readString(value, "locale"),
    name: readString(value, "name"),
    notFoundDescription: readString(value, "notFoundDescription"),
    notFoundTitle: readString(value, "notFoundTitle"),
    ogImage: readString(value, "ogImage"),
    ogImageHeight: readNumber(value, "ogImageHeight"),
    ogImageWidth: readNumber(value, "ogImageWidth"),
    role: readString(value, "role"),
    themeColor: readString(value, "themeColor"),
    url: readString(value, "url"),
});

const readPageCopy = (value: unknown): PageCopy => ({
    backLabel: readString(value, "backLabel"),
    headline: readString(value, "headline"),
    tagline: readString(value, "tagline"),
});

const readSymbol = (value: unknown): AddressSymbol => {
    if (value === "BTC" || value === "ETH" || value === "SOL") {
        return value;
    }

    throw new Error(
        `site.json: unsupported address symbol "${String(value)}".`
    );
};

const readDonationChannel = (value: unknown): DonationChannel => {
    if (!isRecord(value)) {
        throw new Error("site.json: each donation channel must be an object.");
    }

    const kind = readString(value, "kind");
    const name = readString(value, "name");

    if (kind === "link") {
        return {
            blurb: readString(value, "blurb"),
            kind,
            name,
            url: readString(value, "url"),
        };
    }

    if (kind === "embed") {
        return {
            kind,
            name,
            src: readString(value, "src"),
        };
    }

    if (kind === "address") {
        return {
            address: readString(value, "address"),
            blurb: readString(value, "blurb"),
            glyph: readString(value, "glyph"),
            kind,
            name,
            symbol: readSymbol(value.symbol),
        };
    }

    throw new Error(`site.json: unsupported donation channel kind "${kind}".`);
};

const readToolLink = (value: unknown): ToolLink => {
    const kind = readString(value, "kind");

    if (kind !== "repo" && kind !== "page") {
        throw new Error(`site.json: unsupported tool link kind "${kind}".`);
    }

    return {
        kind,
        url: readString(value, "url"),
    };
};

const readTool = (value: unknown): Tool => ({
    description: readString(value, "description"),
    glyph: readString(value, "glyph"),
    link: readToolLink(isRecord(value) ? value.link : undefined),
    name: readString(value, "name"),
});

const readToolCategory = (value: unknown): ToolCategory => ({
    name: readString(value, "name"),
    tools: readObjectArray(value, "tools").map(readTool),
});

const readProject = (value: unknown): Project => {
    if (!isRecord(value)) {
        throw new Error("site.json: each project must be an object.");
    }

    const { theme } = value;

    return {
        brandNote: readString(value, "brandNote"),
        description: readString(value, "description"),
        destination: readString(value, "destination"),
        kicker: readString(value, "kicker"),
        name: readString(value, "name"),
        slug: readString(value, "slug"),
        tags: readStringArray(value, "tags"),
        theme: {
            accent: readString(theme, "accent"),
            monogram: readString(theme, "monogram"),
        },
    };
};

export const SITE = readSiteConfig(siteData.site);

export const avatarURL = readString(siteData.profile, "avatarUrl");

export const CVURL = readString(siteData.profile, "cvUrl");

export const links: SocialLink[] = readObjectArray(
    siteData.profile,
    "socialLinks"
).map((entry) => ({
    link: readString(entry, "url"),
    logo: readString(entry, "logo"),
    name: readString(entry, "name"),
}));

export const DONATE_DESCRIPTION = readString(siteData.donate, "description");

export const DONATE_PAGE = readPageCopy(siteData.donate.page);

export const DONATION_CHANNELS: DonationChannel[] = readObjectArray(
    siteData.donate,
    "channels"
).map(readDonationChannel);

export const TOOLS_DESCRIPTION = readString(siteData.tools, "description");

export const TOOLS_PAGE = readPageCopy(siteData.tools.page);

export const TOOL_CATEGORIES: ToolCategory[] = readObjectArray(
    siteData.tools,
    "categories"
).map(readToolCategory);

export const PROJECTS_DESCRIPTION = readString(
    siteData.projects,
    "description"
);

export const PROJECTS_PAGE = readPageCopy(siteData.projects.page);

export const PROJECTS: Project[] = readObjectArray(
    siteData.projects,
    "items"
).map(readProject);

/** The project behind a slug. */
export const projectBySlug = (slug: string): Project => {
    const project = PROJECTS.find((candidate) => candidate.slug === slug);

    if (!project) {
        throw new Error(`No project for slug "${slug}".`);
    }

    return project;
};
