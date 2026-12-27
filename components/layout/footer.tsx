import { Container } from "@/components/ui/container";
import { site } from "@/lib/profile";

export function Footer() {
    const link = "inline-block py-2 text-white/75 hover:text-white transition-colors";
    return (
        <footer className="mt-10 border-t border-white/10">
            <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
                <div>
                    <p className="font-semibold text-white">{site.name}</p>
                    <p className="mt-1 text-sm text-white/60">{site.title}</p>
                </div>
                <div className="flex flex-wrap gap-x-6 pr-16 text-sm md:pr-0">
                    <a href={`mailto:${site.email}`} className={link}>{site.email}</a>
                    <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>GitHub</a>
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
                </div>
            </Container>
        </footer>
    );
}
