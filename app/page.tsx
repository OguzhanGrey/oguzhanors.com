import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Github, Linkedin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/layout/navigation";
import { FlightStage } from "@/components/marketing/flight-stage";
import { Landing } from "@/components/marketing/landing";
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
    const embedded = pick(["dephro-rocket", "titan-flight-computer"]);
    const ml = pick(["osha-accident-classification"]);
    const web = pick(["online-language", "money-guard"]);
    const all = getAllPosts();
    const posts = [
        ...all.filter((post) => post.topic !== "Web").slice(0, 2),
        ...all.filter((post) => post.topic === "Web").slice(0, 1),
    ];

    return (
        <>
            <Navigation />

            <main className="flex-1">
                <FlightStage>
                    <Container>
                        <div className="max-w-[40rem]">
                            <h1 className="text-[clamp(3.2rem,8vw,7.25rem)] font-extrabold leading-[1.12] tracking-[-0.04em] text-white">
                                {site.name}
                            </h1>
                            <p className="mt-5 text-xl font-semibold leading-snug text-white sm:text-2xl">
                                {site.role}
                                <span className="block text-accent">{site.focus}</span>
                            </p>
                            <p className="mt-5 max-w-[34rem] leading-relaxed text-white/90 sm:text-lg">
                                I build embedded, machine learning and full-stack software. I led the
                                software of two TEKNOFEST rocket teams, worked as a developer at SoftApp,
                                and I am writing my thesis on AI-assisted legal assessment.
                            </p>

                            <div className="mt-7 flex flex-wrap gap-3">
                                <Button asChild size="lg" className="h-12 px-6">
                                    <Link href="/projects">
                                        See projects <ArrowRight className="ml-2 h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button asChild variant="outline" size="lg" className="hidden h-12 border-white/40 px-6 sm:inline-flex">
                                    <a href={`mailto:${site.email}`}>{site.email}</a>
                                </Button>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-x-6 text-sm text-white/90 max-sm:[@media(max-height:740px)]:hidden">
                                <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 hover:text-white">
                                    <Github className="h-5 w-5" /> GitHub
                                </a>
                                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 py-3 hover:text-white">
                                    <Linkedin className="h-5 w-5" /> LinkedIn
                                </a>
                                <span className="hidden py-3 sm:inline">{site.location}</span>
                            </div>
                        </div>
                    </Container>
                </FlightStage>

                <section className="py-14 md:py-20">
                    <Container className="lg:grid lg:grid-cols-[18rem_1fr] lg:gap-x-12">
                        <h2 className="rise mb-8 text-3xl font-bold leading-tight tracking-tight text-white lg:sticky lg:top-28 lg:self-start lg:text-4xl">Embedded</h2>
                        <div className="rise min-w-0">
                        {embedded.map((project) => (
                            <ProjectRow key={project.slug} project={project} />
                        ))}
                        </div>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container className="lg:grid lg:grid-cols-[18rem_1fr] lg:gap-x-12">
                        <h2 className="rise mb-8 text-3xl font-bold leading-tight tracking-tight text-white lg:sticky lg:top-28 lg:self-start lg:text-4xl">Machine learning & NLP</h2>
                        <div className="rise min-w-0">
                        {ml.map((project) => (
                            <ProjectRow key={project.slug} project={project} />
                        ))}
                        <div className="grid gap-x-10 gap-y-3 border-t border-white/10 py-8 md:grid-cols-[11rem_1fr]">
                            <p className="text-sm text-white/75">In progress</p>
                            <div>
                                <h3 className="text-xl font-semibold text-white md:text-2xl">Graduation thesis</h3>
                                <p className="mt-2 max-w-2xl leading-relaxed text-white/80">{thesis}</p>
                            </div>
                        </div>
                        </div>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container className="lg:grid lg:grid-cols-[18rem_1fr] lg:gap-x-12">
                        <h2 className="rise mb-8 text-3xl font-bold leading-tight tracking-tight text-white lg:sticky lg:top-28 lg:self-start lg:text-4xl">Web</h2>
                        <div className="rise min-w-0">
                        {web.map((project) => (
                            <ProjectRow key={project.slug} project={project} />
                        ))}
                        </div>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container className="lg:grid lg:grid-cols-[18rem_1fr] lg:gap-x-12">
                        <h2 className="rise mb-8 text-3xl font-bold leading-tight tracking-tight text-white lg:sticky lg:top-28 lg:self-start lg:text-4xl">Work</h2>
                        <div className="rise min-w-0">
                        <Timeline items={experience.filter((item) => !item.href)} />
                        <dl className="mt-10 border-t border-white/10">
                            {skills.map((group) => (
                                <div key={group.name} className="grid gap-x-10 gap-y-1 border-b border-white/10 py-4 md:grid-cols-[11rem_1fr]">
                                    <dt className="text-sm leading-7 text-white/75">{group.name}</dt>
                                    <dd className="text-white/85">{group.items}</dd>
                                </div>
                            ))}
                        </dl>
                        <Button asChild variant="outline" className="mt-8 h-11 border-white/25">
                            <Link href="/about">Education and full background</Link>
                        </Button>
                        </div>
                    </Container>
                </section>

                <section className="py-14 md:py-20">
                    <Container className="lg:grid lg:grid-cols-[18rem_1fr] lg:gap-x-12">
                        <div className="rise mb-8 flex items-baseline justify-between gap-4 lg:block">
                            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white lg:mb-3 lg:text-4xl">Writing</h2>
                            <Link href="/writing" className="py-2 text-sm text-accent underline underline-offset-4 hover:text-white">
                                All articles
                            </Link>
                        </div>
                        <div className="rise grid gap-x-10 md:grid-cols-3">
                            {posts.map((post) => (
                                <Link key={post.slug} href={`/writing/${post.slug}`} className="group border-t border-white/10 py-6 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                                    <time dateTime={post.date} className="text-sm text-white/75">{formatMonth(post.date)}</time>
                                    <h3 className="mt-2 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-accent">{post.title}</h3>
                                    <p className="mt-2 leading-relaxed text-white/80">{post.description}</p>
                                </Link>
                            ))}
                        </div>
                    </Container>
                </section>
            </main>

            <Landing />
        </>
    );
}
