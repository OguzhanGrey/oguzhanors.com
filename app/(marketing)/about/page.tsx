import Link from "next/link";
import { Navigation } from "@/components/layout/navigation";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/marketing/timeline";
import { education, experience, site, skills, thesis } from "@/lib/profile";

export const metadata = {
    title: "About",
    description: `${site.title}. Experience, education and skills of ${site.name}.`,
    alternates: { canonical: "/about" },
};

const principles = [
    ["Reliability before features.", "A system that fails in a known way is better than one that corrupts its state without telling you."],
    ["Know the state.", "In a rocket you need to know which state the hardware is in at every moment."],
    ["Start from the limits.", "Memory, timing and bandwidth shape the design from the first day."],
];

export default function AboutPage() {
    return (
        <>
            <Navigation />

            <main className="flex-1 pt-28 pb-20 md:pt-36">
                <Container className="max-w-4xl">
                    <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-5xl">About me</h1>
                    <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-white/75">
                        <p>
                            I study computer engineering at Adnan Menderes University in Aydın. Most of my
                            project time has gone into rockets: reading sensors on an STM32, deciding when to open
                            the parachute, and getting the data down to the ground station.
                        </p>
                        <p>
                            My other interest is machine learning, mainly natural language processing. I also
                            have work experience in web development, so I am used to building the software
                            around a model or a device as well.
                        </p>
                    </div>

                    <section className="mt-16">
                        <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">Experience</h2>
                        <Timeline items={experience} />
                    </section>

                    <section className="mt-14">
                        <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">Education</h2>
                        <Timeline items={education} />
                        <p className="border-t border-white/10 pt-6 leading-relaxed text-white/75">
                            <strong className="font-semibold text-white">Thesis (in progress):</strong> {thesis}
                        </p>
                    </section>

                    <section className="mt-14">
                        <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">Skills</h2>
                        <dl className="border-t border-white/10">
                            {skills.map((group) => (
                                <div key={group.name} className="grid gap-x-10 gap-y-1 border-b border-white/10 py-4 md:grid-cols-[11rem_1fr]">
                                    <dt className="text-sm leading-7 text-white/60">{group.name}</dt>
                                    <dd className="text-white/85">{group.items}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    <section className="mt-14">
                        <h2 className="mb-6 text-2xl font-bold tracking-tight text-white">How I work</h2>
                        <ul className="max-w-2xl space-y-4 leading-relaxed text-white/75">
                            {principles.map(([title, text]) => (
                                <li key={title}>
                                    <strong className="font-semibold text-white">{title}</strong> {text}
                                </li>
                            ))}
                        </ul>
                        <Button asChild size="lg" className="mt-10 h-12">
                            <Link href="/contact">Get in touch</Link>
                        </Button>
                    </section>
                </Container>
            </main>

            <Footer />
        </>
    );
}
