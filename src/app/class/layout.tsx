import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Starting Class",
    description: "Find the optimal starting class for your Elden Ring build.",
    alternates: {
        canonical: "https://haligtree.camburgaler.com/class",
    },
};

export default function RouteLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
