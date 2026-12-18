import type { Metadata } from "next";

import { getChangelogHtml } from "./script";

export const metadata: Metadata = {
    title: "About This Project",
    description: "About Haligtree, the Elden Ring build planner and optimizer.",
    alternates: {
        canonical: "https://haligtree.camburgaler.com/about",
    },
};

export default async function AboutPage() {
    const changelogHtml = await getChangelogHtml();

    return (
        <div className="prose max-w-full p-6">
            <h1>About This Project</h1>
            <div dangerouslySetInnerHTML={{ __html: changelogHtml }} />
        </div>
    );
}
