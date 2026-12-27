import type { Project } from "@/lib/constants";
import { avatarURL, links, PROJECTS, SITE } from "@/lib/constants";

/** Production origin, normalized without a trailing slash. */
export const SITE_URL = SITE.url.replace(/\/+$/u, "");

export const SITE_NAME = SITE.name;

export const SITE_ROLE = SITE.role;

export const SITE_DESCRIPTION = SITE.description;

export const SITE_TITLE = `${SITE_NAME} — ${SITE_ROLE}`;

const SOCIAL_CARD = `${SITE_URL}${SITE.ogImage}`;
const SOCIAL_CARD_ALT = `${SITE_NAME}, ${SITE_ROLE}`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const ROBOTS_DIRECTIVES =
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

type JsonLdValue = JsonLd | JsonLdValue[] | boolean | null | number | string;

/** A JSON-LD node. `@graph` is used wherever more than one node is needed. */
export interface JsonLd {
    [key: string]: JsonLdValue;
}

/** A `link` tag contributed by the SEO layer. */
export interface HeadLink {
    as?: string;
    href: string;
    hreflang?: string;
    rel: string;
    sizes?: string;
    type?: string;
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
    { content: String(SITE.ogImageHeight), property: "og:image:height" },
    { content: String(SITE.ogImageWidth), property: "og:image:width" },
    { content: SOCIAL_CARD_ALT, property: "og:image:alt" },
];

const twitterMeta = (title: string, description: string): HeadMeta[] => [
    { content: "summary_large_image", name: "twitter:card" },
    { content: title, name: "twitter:title" },
    { content: description, name: "twitter:description" },
    { content: SOCIAL_CARD, name: "twitter:image" },
    { content: SOCIAL_CARD_ALT, name: "twitter:image:alt" },
];

/** Site-wide entity graph, emitted on every page by the layout. */
const SITE_GRAPH: JsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@id": WEBSITE_ID,
            "@type": "WebSite",
            description: SITE_DESCRIPTION,
            inLanguage: SITE.language,
            name: SITE_NAME,
            publisher: { "@id": PERSON_ID },
            url: absoluteURL("/"),
        },
        {
            "@id": PERSON_ID,
            "@type": "Person",
            alternateName: SITE_NAME,
            description: SITE_DESCRIPTION,
            image: absoluteURL(avatarURL),
            jobTitle: SITE_ROLE,
            name: SITE.fullName,
            sameAs: links.map((entry) => entry.link),
            url: absoluteURL("/"),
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
        { href: "/favicon.ico", rel: "icon", type: "image/x-icon" },
        { href: "/logo192.png", rel: "apple-touch-icon", sizes: "192x192" },
        { href: "/manifest.json", rel: "manifest" },
        {
            href: "/sitemap.xml",
            rel: "sitemap",
            type: "application/xml",
        },
    ],
    meta: [
        { charSet: "utf-8" },
        { content: "width=device-width, initial-scale=1", name: "viewport" },
        { content: SITE.themeColor, name: "theme-color" },
        { content: "dark", name: "color-scheme" },
        { content: SITE.fullName, name: "author" },
        { content: ROBOTS_DIRECTIVES, name: "robots" },
        { title: SITE_TITLE },
        { content: SITE_DESCRIPTION, name: "description" },
        { content: SITE_TITLE, property: "og:title" },
        { content: SITE_DESCRIPTION, property: "og:description" },
        { content: "website", property: "og:type" },
        { content: SITE_URL, property: "og:url" },
        { content: SITE_NAME, property: "og:site_name" },
        { content: SITE.locale, property: "og:locale" },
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
    structuredData?: JsonLd | JsonLd[];
    /** Keeps the page out of search indexes (404s, utility routes). */
    noindex?: boolean;
}

/**
 * Head tags for one page. Canonicals live here and never on the site head:
 * only real pages should expose a canonical URL.
 */
export const pageHead = ({
    title,
    description,
    path,
    structuredData,
    noindex = false,
}: PageHeadOptions): PageHead => {
    const url = absoluteURL(path);
    let nodes: JsonLd[] = [];
    if (structuredData) {
        nodes = Array.isArray(structuredData)
            ? structuredData
            : [structuredData];
    }

    return {
        links: noindex ? [] : [{ href: url, rel: "canonical" }],
        meta: [
            { title },
            { content: description, name: "description" },
            ...(noindex
                ? [{ content: "noindex, nofollow", name: "robots" }]
                : []),
            { content: title, property: "og:title" },
            { content: description, property: "og:description" },
            { content: "website", property: "og:type" },
            { content: url, property: "og:url" },
            { content: SITE_NAME, property: "og:site_name" },
            { content: SITE.locale, property: "og:locale" },
            ...OG_IMAGE_META,
            ...twitterMeta(title, description),
        ],
        scripts: nodes.map(jsonLdScript),
    };
};

/** Ties the homepage to the person node, so the two read as one entity. */
export const profileStructuredData = (): JsonLd => ({
    "@context": "https://schema.org",
    "@id": `${absoluteURL("/")}#webpage`,
    "@type": "ProfilePage",
    about: { "@id": PERSON_ID },
    description: SITE_DESCRIPTION,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
    name: SITE_TITLE,
    url: absoluteURL("/"),
});

/** Generic webpage node for secondary pages. */
export const webPageStructuredData = ({
    name,
    description,
    path,
}: {
    name: string;
    description: string;
    path: string;
}): JsonLd => ({
    "@context": "https://schema.org",
    "@id": `${absoluteURL(path)}#webpage`,
    "@type": "WebPage",
    about: { "@id": PERSON_ID },
    description,
    isPartOf: { "@id": WEBSITE_ID },
    name,
    url: absoluteURL(path),
});

/** Breadcrumb trail for a page nested below the homepage. */
export const breadcrumbStructuredData = (
    items: { name: string; path: string }[]
): JsonLd => {
    const lastItem = items.at(-1);

    return {
        "@context": "https://schema.org",
        "@id": `${absoluteURL(lastItem?.path ?? "/")}#breadcrumb`,
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            item: absoluteURL(item.path),
            name: item.name,
            position: index + 1,
        })),
    };
};

/** The projects index as an ordered list of the project pages on this site. */
export const projectsStructuredData = (description: string): JsonLd => ({
    "@context": "https://schema.org",
    "@id": `${absoluteURL("/projects")}#webpage`,
    "@type": "CollectionPage",
    about: { "@id": PERSON_ID },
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
    genre: project.kicker,
    inLanguage: SITE.language,
    keywords: project.tags.join(", "),
    name: project.name,
    sameAs: project.destination,
    url: absoluteURL(`/projects/${project.slug}`),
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

/** Crawl rules, generated from the same origin as the sitemap. */
export const robotsTxt = () =>
    [
        "User-agent: *",
        "Allow: /",
        "Disallow: /install",
        "",
        `Sitemap: ${absoluteURL("/sitemap.xml")}`,
        "",
    ].join("\n");
