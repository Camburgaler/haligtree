import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Weapon Finder",
    description: "Find the best weapons for your Elden Ring build's stats and infusions.",
    alternates: {
        canonical: "https://haligtree.camburgaler.com/weapons",
    },
};

export default function RouteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
