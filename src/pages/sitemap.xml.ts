import type { APIRoute } from "astro";

import { sitemapXml } from "@/lib/seo";

// Generated from the same constants the pages are: adding a project adds its
// page here. Static for the life of a deploy, so it caches hard.
export const GET: APIRoute = () =>
    new Response(sitemapXml(), {
        headers: {
            "cache-control": "public, max-age=3600",
            "content-type": "application/xml; charset=utf-8",
        },
    });
