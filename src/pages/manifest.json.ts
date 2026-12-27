import type { APIRoute } from "astro";

import { SITE } from "@/lib/constants";

export const GET: APIRoute = () =>
    new Response(
        JSON.stringify(
            {
                background_color: SITE.themeColor,
                description: SITE.description,
                display: "standalone",
                icons: [
                    {
                        sizes: "192x192",
                        src: "/logo192.png",
                        type: "image/png",
                    },
                    {
                        sizes: "512x512",
                        src: "/logo512.png",
                        type: "image/png",
                    },
                ],
                name: `${SITE.name} — ${SITE.role}`,
                short_name: SITE.name,
                start_url: "/",
                theme_color: SITE.themeColor,
            },
            null,
            2
        ),
        {
            headers: {
                "content-type": "application/manifest+json; charset=utf-8",
            },
        }
    );
