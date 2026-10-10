import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { siteHead } from "@/lib/seo";

import appCss from "../styles.css?url";

const RootDocument = ({ children }: { children: React.ReactNode }) => (
    <html lang="en">
        <head>
            <HeadContent />
        </head>
        <body>
            <main className="relative flex w-full flex-col text-white md:px-15">
                {children}
            </main>
            <TanStackDevtools
                config={{
                    position: "bottom-right",
                }}
                plugins={[
                    {
                        name: "Tanstack Router",
                        render: <TanStackRouterDevtoolsPanel />,
                    },
                ]}
            />
            <Scripts />
        </body>
    </html>
);

export const Route = createRootRoute({
    head: () => {
        const { links, meta, scripts } = siteHead();

        return {
            links: [{ href: appCss, rel: "stylesheet" }, ...links],
            meta,
            scripts,
        };
    },

    shellComponent: RootDocument,
});
