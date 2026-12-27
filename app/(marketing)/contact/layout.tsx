import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Contact Oğuzhan Örs about embedded software, machine learning and engineering roles.",
    alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
