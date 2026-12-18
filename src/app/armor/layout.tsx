import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Armor Optimizer",
    description: "Maximize the defensive stats of your Elden Ring build.",
    alternates: {
        canonical: "https://haligtree.camburgaler.com/armor",
    },
};

export default function RouteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
