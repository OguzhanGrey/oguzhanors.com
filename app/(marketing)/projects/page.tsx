import { getAllProjects } from "@/lib/mdx";
import { ProjectRow } from "@/components/marketing/project-row";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";

export const metadata = {
    title: "Projects",
    description: "Rocket flight software, embedded systems and NLP projects by Oğuzhan Örs.",
    alternates: { canonical: "/projects" },
};

const groups = [
    { category: "Embedded", title: "Rockets & embedded" },
    { category: "AI / ML", title: "AI & machine learning" },
    { category: "Web", title: "Earlier web projects" },
];

export default function ProjectsPage() {
    const projects = getAllProjects();

    return (
        <>
            <Navigation />

            <main className="flex-1 pt-28 pb-20 md:pt-36">
                <Container>
                    <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">Projects</h1>
                    <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/70">
                        Flight software and telemetry from the rocket teams, course work in NLP, and a few
                        older web applications.
                    </p>

                    {groups.map((group) => (
                        <section key={group.category} className="mt-16">
                            <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">{group.title}</h2>
                            {projects
                                .filter((project) => project.category === group.category)
                                .map((project) => (
                                    <ProjectRow key={project.slug} project={project} />
                                ))}
                        </section>
                    ))}
                </Container>
            </main>

            <Footer />
        </>
    );
}
