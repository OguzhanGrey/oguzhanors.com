import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { FlightProfile } from "@/components/marketing/flight-profile";
import { ProjectRow } from "@/components/marketing/project-row";
import { Timeline } from "@/components/marketing/timeline";
import { getAllPosts, getProjectBySlug } from "@/lib/mdx";
import { experience, site, skills, thesis } from "@/lib/profile";
import { formatMonth } from "@/lib/utils";
import { Project } from "@/types/content";

export const metadata: Metadata = {
    title: { absolute: `${site.name} | ${site.title}` },
    description: site.description,
    alternates: { canonical: "/" },
};

const pick = (slugs: string[]) =>
    slugs.map((slug) => getProjectBySlug(slug)).filter((p): p is Project => p !== null);

export default function Home() {
    const rockets = pick(["dephro-rocket", "titan-flight-computer"]);
    const ml = pick(["osha-accident-classification"]);
    const posts = getAllPosts().filter((post) => post.topic !== "Web").slice(0, 3);

    return (
        <>
            <Navigation />

            <main className="flex-1">
                <section className="pt-28 pb-16 md:pt-36 md:pb-24">
                    <Container>
                        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
                            <div>
                                <h1 className="text-5xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-6xl lg:text-7xl">
                                    {site.name}
                                </h1>
                                <p className="mt-4 text-xl font-medium leading-snug text-white sm:text-2xl">
                                    {site.role}
                                    <span className="block text-accent">{site.focus}</span>
                                </p>
                                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
                                    I write flight software for student rockets and work on natural language
                                    processing. I was the software lead of two TEKNOFEST teams. One of our
                                    rockets, Dephro, flew and placed 9th in Türkiye.
                                </p>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    <Button asChild size="lg" className="h-12">
                                        <Link href="/projects">
                                            See projects <ArrowRight className="ml-2 h-4 w-4" />
                                        </Link>
                                    </Button>
                                    <Button asChild variant="outline" size="lg" className="h-12 border-white/25">
                                        <a href={`mailto:${site.email}`}>{site.email}</a>
                                    </Button>
                                </div>

                                <div className="mt-6 flex flex-wrap items-center gap-x-6 text-sm text-white/70">
                                    <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 hover:text-white">
                                        <Github className="h-5 w-5" /> GitHub
                                    </a>
                                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 hover:text-white">
                                        <Linkedin className="h-5 w-5" /> LinkedIn
                                    </a>
                                    <span className="py-3">{site.location}</span>
                                </div>
                            </div>

                            <FlightProfile />
                        </div>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container>
                        <h2 className="mb-8 text-3xl font-bold tracking-tight text-white">Rocket software</h2>
                        {rockets.map((project) => (
                            <ProjectRow key={project.slug} project={project} />
                        ))}
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container>
                        <h2 className="mb-8 text-3xl font-bold tracking-tight text-white">Machine learning & NLP</h2>
                        {ml.map((project) => (
                            <ProjectRow key={project.slug} project={project} />
                        ))}
                        <div className="grid gap-x-10 gap-y-3 border-t border-white/10 py-8 md:grid-cols-[11rem_1fr]">
                            <p className="text-sm text-white/60">In progress</p>
                            <div>
                                <h3 className="text-xl font-semibold text-white md:text-2xl">Graduation thesis</h3>
                                <p className="mt-2 max-w-2xl leading-relaxed text-white/70">{thesis}</p>
                            </div>
                        </div>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container>
                        <h2 className="mb-8 text-3xl font-bold tracking-tight text-white">Work</h2>
                        <Timeline items={experience.filter((item) => !item.href)} />
                        <dl className="mt-10 border-t border-white/10">
                            {skills.map((group) => (
                                <div key={group.name} className="grid gap-x-10 gap-y-1 border-b border-white/10 py-4 md:grid-cols-[11rem_1fr]">
                                    <dt className="text-sm leading-7 text-white/60">{group.name}</dt>
                                    <dd className="text-white/85">{group.items}</dd>
                                </div>
                            ))}
                        </dl>
                        <Button asChild variant="outline" className="mt-8 h-11 border-white/25">
                            <Link href="/about">Education and full background</Link>
                        </Button>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container>
                        <div className="mb-8 flex items-baseline justify-between gap-4">
                            <h2 className="text-3xl font-bold tracking-tight text-white">Writing</h2>
                            <Link href="/writing" className="py-2 text-sm text-accent underline underline-offset-4 hover:text-white">
                                All articles
                            </Link>
                        </div>
                        <div className="grid gap-x-10 md:grid-cols-3">
                            {posts.map((post) => (
                                <Link key={post.slug} href={`/writing/${post.slug}`} className="group border-t border-white/10 py-6 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                    <time dateTime={post.date} className="text-sm text-white/60">{formatMonth(post.date)}</time>
                                    <h3 className="mt-2 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-accent">{post.title}</h3>
                                    <p className="mt-2 leading-relaxed text-white/70">{post.description}</p>
                                </Link>
                            ))}
                        </div>
                    </Container>
                </section>
            </main>

            <Footer />
        </>
    );
}
