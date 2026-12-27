import { describe, expect, it } from "vite-plus/test";

import { PROJECTS } from "@/lib/constants";
import {
    absoluteURL,
    breadcrumbStructuredData,
    pageHead,
    profileStructuredData,
    robotsTxt,
    SITE_URL,
    sitemapXml,
} from "@/lib/seo";

describe("SEO metadata", () => {
    it("canonicalises page URLs against the production origin", () => {
        const head = pageHead({
            description: "Selected projects",
            path: "/projects",
            structuredData: profileStructuredData(),
            title: "Projects",
        });

        expect(head.links).toContainEqual({
            href: `${SITE_URL}/projects`,
            rel: "canonical",
        });
        expect(head.meta).toContainEqual({
            content: `${SITE_URL}/projects`,
            property: "og:url",
        });
        expect(head.scripts).toHaveLength(1);
        expect(JSON.parse(head.scripts[0]?.children ?? "{}")).toMatchObject({
            "@type": "ProfilePage",
        });
    });

    it("declares the social card with its real 1200x630 dimensions", () => {
        const head = pageHead({
            description: "Selected projects",
            path: "/projects",
            title: "Projects",
        });

        expect(head.meta).toContainEqual({
            content: "1200",
            property: "og:image:width",
        });
        expect(head.meta).toContainEqual({
            content: "630",
            property: "og:image:height",
        });
    });

    it("supports multiple structured data nodes and breadcrumbs", () => {
        const head = pageHead({
            description: "A project",
            path: "/projects/example",
            structuredData: [
                profileStructuredData(),
                breadcrumbStructuredData([
                    { name: "Home", path: "/" },
                    { name: "Projects", path: "/projects" },
                    { name: "Example", path: "/projects/example" },
                ]),
            ],
            title: "Example",
        });

        expect(head.scripts).toHaveLength(2);
        expect(JSON.parse(head.scripts[1]?.children ?? "{}")).toMatchObject({
            "@type": "BreadcrumbList",
            itemListElement: [
                { name: "Home", position: 1 },
                { name: "Projects", position: 2 },
                { name: "Example", position: 3 },
            ],
        });
    });

    it("keeps noindex pages out of the index with no canonical URL", () => {
        const head = pageHead({
            description: "Missing page",
            noindex: true,
            path: "/404",
            title: "Not found",
        });

        expect(head.links).toHaveLength(0);
        expect(head.meta).toContainEqual({
            content: "noindex, nofollow",
            name: "robots",
        });
    });

    it("lists every project page in the sitemap and skips the script route", () => {
        const xml = sitemapXml();

        for (const project of PROJECTS) {
            expect(xml).toContain(
                `<loc>${absoluteURL(`/projects/${project.slug}`)}</loc>`
            );
        }
        expect(xml).not.toContain("/install");
        expect(xml).not.toContain("/404");
    });

    it("points robots.txt at the sitemap and keeps the installer out of crawl", () => {
        const robots = robotsTxt();

        expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
        expect(robots).toContain("Disallow: /install");
    });
});
