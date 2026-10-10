import type { Project } from "@/lib/constants";
import { avatarURL, links, PROJECTS } from "@/lib/constants";

/** Production origin. Every canonical, OG URL and sitemap entry hangs off it. */
export const SITE_URL = "https://rayhanhamada.my.id";

export const SITE_NAME = "Rayhan Hamada";

export const SITE_ROLE = "Software Engineer";

export const SITE_DESCRIPTION =
    "Personal site of Muhammad Rayhan Hamada Budiman, software engineer. Projects he has shipped, the tools he uses daily, and how to support his work.";

export const SITE_TITLE = `${SITE_NAME} — ${SITE_ROLE}`;

const SOCIAL_CARD = `${SITE_URL}/og.png`;
const SOCIAL_CARD_ALT = `${SITE_NAME}, ${SITE_ROLE}`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type JsonLdValue = JsonLd | JsonLdValue[] | boolean | null | number | string;

/** A JSON-LD node. `@graph` is used wherever more than one node is needed. */
export interface JsonLd {
    [key: string]: JsonLdValue;
}

/** A `link` tag contributed by the SEO layer. */
export interface HeadLink {
    href: string;
    rel: string;
    sizes?: string;
}

/** A `meta` tag contributed by the SEO layer. `title` sets the document title. */
export interface HeadMeta {
    charSet?: string;
    content?: string;
    name?: string;
    property?: string;
    title?: string;
}

/** An inline head `script` tag, carrying structured data. */
export interface HeadScript {
    children: string;
    type: string;
}

/** Head tags a route contributes to the document. */
export interface PageHead {
    links: HeadLink[];
    meta: HeadMeta[];
    scripts: HeadScript[];
}

/** Absolute production URL for a site-relative route path. */
export const absoluteURL = (path: string) => new URL(path, SITE_URL).href;

/** Every indexable page. `/install` is excluded: it serves a script, not a page. */
export const INDEXABLE_PATHS = [
    "/",
    "/projects",
    "/my-tools",
    "/donate",
    ...PROJECTS.map((project) => `/projects/${project.slug}`),
];

/**
 * Serialises structured data for the document head. `<` is written as `\u003c`
 * so no value in the payload can close the tag it sits in.
 */
const jsonLdScript = (jsonLd: JsonLd): HeadScript => ({
    children: JSON.stringify(jsonLd).replaceAll("<", "\\u003c"),
    type: "application/ld+json",
});

const OG_IMAGE_META: HeadMeta[] = [
    { content: SOCIAL_CARD, property: "og:image" },
    { content: "1200", property: "og:image:height" },
    { content: "630", property: "og:image:width" },
    { content: SOCIAL_CARD_ALT, property: "og:image:alt" },
];

const twitterMeta = (title: string, description: string): HeadMeta[] => [
    { content: "summary_large_image", name: "twitter:card" },
    { content: title, name: "twitter:title" },
    { content: description, name: "twitter:description" },
    { content: SOCIAL_CARD, name: "twitter:image" },
    { content: SOCIAL_CARD_ALT, name: "twitter:image:alt" },
];

/** Site-wide entity graph, emitted on every page by the root route. */
const SITE_GRAPH: JsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@id": WEBSITE_ID,
            "@type": "WebSite",
            description: SITE_DESCRIPTION,
            inLanguage: "en",
            name: SITE_NAME,
            publisher: { "@id": PERSON_ID },
            url: `${SITE_URL}/`,
        },
        {
            "@id": PERSON_ID,
            "@type": "Person",
            alternateName: SITE_NAME,
            image: avatarURL,
            jobTitle: SITE_ROLE,
            name: "Muhammad Rayhan Hamada Budiman",
            sameAs: links.map((entry) => entry.link),
            url: `${SITE_URL}/`,
        },
    ],
};

/**
 * Defaults for the whole document. Routes override these tag by tag: the head
 * layer keeps the first `meta` it sees per `name`/`property`, deepest route
 * first, so page tags win over these.
 */
export const siteHead = (): PageHead => ({
    links: [
        { href: "/favicon.ico", rel: "icon" },
        { href: "/logo192.png", rel: "apple-touch-icon", sizes: "192x192" },
        { href: "/manifest.json", rel: "manifest" },
    ],
    meta: [
        { charSet: "utf-8" },
        { content: "width=device-width, initial-scale=1", name: "viewport" },
        { content: "#303030", name: "theme-color" },
        { title: SITE_TITLE },
        { content: SITE_DESCRIPTION, name: "description" },
        { content: SITE_TITLE, property: "og:title" },
        { content: SITE_DESCRIPTION, property: "og:description" },
        { content: "website", property: "og:type" },
        { content: SITE_URL, property: "og:url" },
        { content: SITE_NAME, property: "og:site_name" },
        { content: "en_US", property: "og:locale" },
        ...OG_IMAGE_META,
        ...twitterMeta(SITE_TITLE, SITE_DESCRIPTION),
    ],
    scripts: [jsonLdScript(SITE_GRAPH)],
});

interface PageHeadOptions {
    title: string;
    description: string;
    /** Route path, e.g. `/projects`. Drives the canonical and `og:url`. */
    path: string;
    structuredData?: JsonLd;
}

/**
 * Head tags for one page. Canonicals live here and never on the root route:
 * the head layer concatenates `links` from every match, so a root canonical
 * would ship a second, wrong one on every page.
 */
export const pageHead = ({
    title,
    description,
    path,
    structuredData,
}: PageHeadOptions): PageHead => {
    const url = absoluteURL(path);

    return {
        links: [{ href: url, rel: "canonical" }],
        meta: [
            { title },
            { content: description, name: "description" },
            { content: title, property: "og:title" },
            { content: description, property: "og:description" },
            { content: "website", property: "og:type" },
            { content: url, property: "og:url" },
            { content: SITE_NAME, property: "og:site_name" },
            { content: "en_US", property: "og:locale" },
            ...OG_IMAGE_META,
            ...twitterMeta(title, description),
        ],
        scripts: structuredData ? [jsonLdScript(structuredData)] : [],
    };
};

/** Ties the homepage to the person node, so the two read as one entity. */
export const profileStructuredData = (): JsonLd => ({
    "@context": "https://schema.org",
    "@id": `${SITE_URL}/#webpage`,
    "@type": "ProfilePage",
    about: { "@id": PERSON_ID },
    description: SITE_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    name: SITE_TITLE,
    url: `${SITE_URL}/`,
});

/** The projects index as an ordered list of the project pages on this site. */
export const projectsStructuredData = (description: string): JsonLd => ({
    "@context": "https://schema.org",
    "@id": `${absoluteURL("/projects")}#webpage`,
    "@type": "CollectionPage",
    description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
        "@type": "ItemList",
        itemListElement: PROJECTS.map((project, index) => ({
            "@type": "ListItem",
            name: project.name,
            position: index + 1,
            url: absoluteURL(`/projects/${project.slug}`),
        })),
        numberOfItems: PROJECTS.length,
    },
    url: absoluteURL("/projects"),
});

/** One project page, described as the work it presents. */
export const projectStructuredData = (project: Project): JsonLd => ({
    "@context": "https://schema.org",
    "@id": `${absoluteURL(`/projects/${project.slug}`)}#work`,
    "@type": "CreativeWork",
    creator: { "@id": PERSON_ID },
    description: project.description,
    keywords: project.tags.join(", "),
    name: project.name,
    url: project.destination,
});

/**
 * The sitemap. `lastmod` is deliberately absent: nothing here changes without
 * a deploy, and a build stamp would only teach crawlers to distrust the field.
 */
export const sitemapXml = () =>
    [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...INDEXABLE_PATHS.map(
            (path) => `  <url><loc>${absoluteURL(path)}</loc></url>`
        ),
        "</urlset>",
        "",
    ].join("\n");
