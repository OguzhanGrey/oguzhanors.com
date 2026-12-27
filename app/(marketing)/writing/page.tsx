import Link from "next/link";
import { getAllPosts } from "@/lib/mdx";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { formatMonth } from "@/lib/utils";

export const metadata = {
    title: "Writing",
    description: "Notes on embedded systems, telemetry and software design.",
    alternates: { canonical: "/writing" },
};

export default function WritingPage() {
    const posts = getAllPosts();
    const groups = [
        { title: "Embedded systems", posts: posts.filter((post) => post.topic !== "Web") },
        { title: "Web and architecture", posts: posts.filter((post) => post.topic === "Web") },
    ];

    return (
        <>
            <Navigation />

            <main className="flex-1 pt-28 pb-20 md:pt-36">
                <Container className="max-w-4xl">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">Writing</h1>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
                        Notes on embedded systems, telemetry and software design.
                    </p>

                    {groups.map((group) => (
                        <section key={group.title} className="mt-14">
                            <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">{group.title}</h2>
                            {group.posts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/writing/${post.slug}`}
                                    className="group grid gap-x-10 gap-y-2 rounded-sm border-t border-white/10 py-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent md:grid-cols-[7rem_1fr]"
                                >
                                    <time dateTime={post.date} className="text-sm leading-7 text-white/60">{formatMonth(post.date)}</time>
                                    <div>
                                        <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-accent">{post.title}</h3>
                                        <p className="mt-2 leading-relaxed text-white/70">{post.description}</p>
                                    </div>
                                </Link>
                            ))}
                        </section>
                    ))}
                </Container>
            </main>

            <Footer />
        </>
    );
}