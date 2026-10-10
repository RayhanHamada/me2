import { createFileRoute } from "@tanstack/react-router";

// Served verbatim. `?raw` inlines the script at build time, so the endpoint
// needs no filesystem or network access at request time.
import installScript from "@/scripts/omp-debian.sh?raw";

export const Route = createFileRoute("/install")({
    server: {
        handlers: {
            GET: () =>
                new Response(installScript, {
                    headers: {
                        "cache-control": "public, max-age=300",
                        "content-type": "text/plain; charset=utf-8",
                        // A shell script has no business in a search index.
                        "x-robots-tag": "noindex, nofollow",
                    },
                }),
        },
    },
});
