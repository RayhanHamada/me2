import { describe, expect, it } from "vite-plus/test";

import { PROJECTS } from "@/lib/constants";
import {
    absoluteURL,
    pageHead,
    profileStructuredData,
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

    it("lists every project page in the sitemap and skips the script route", () => {
        const xml = sitemapXml();

        for (const project of PROJECTS) {
            expect(xml).toContain(
                `<loc>${absoluteURL(`/projects/${project.slug}`)}</loc>`
            );
        }
        expect(xml).not.toContain("/install");
    });
});
