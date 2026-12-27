"use client";

import { useEffect, useRef } from "react";
import { Container } from "@/components/ui/container";
import { site } from "@/lib/profile";
import { followScroll, ramp } from "@/lib/scroll";

/** Touchdown, and the home page's footer. */
export function Landing() {
    const root = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = root.current;
        if (!section) return;
        const chute = section.querySelector<HTMLElement>("[data-chute]")!;
        return followScroll(
            section,
            () => 1 - (section.getBoundingClientRect().bottom - window.innerHeight) / section.offsetHeight,
            (p) => {
                const small = window.innerWidth < 1024;
                const down = ramp(p, 0.25, 0.97, "out");
                chute.style.transform = `translate3d(${(1 - down) * (small ? 0 : 7)}vw, ${(1 - down) * (small ? -12 : -26)}svh, 0) rotate(${(1 - down) * Math.sin(p * 14) * 5}deg)`;
            }
        );
    }, []);

    return (
        <footer ref={root} className="landing">
            <div aria-hidden="true">
                <picture className="fl-photo">
                    <source media="(max-aspect-ratio: 1/1)" srcSet="/flight/field-tall.webp" />
                    <img src="/flight/field.webp" alt="" loading="lazy" />
                </picture>
                <div data-chute className="fl-chute">
                    <img className="fl-canopy" src="/flight/canopy.webp" alt="" loading="lazy" />
                    <img className="fl-body" src="/flight/body.webp" alt="" loading="lazy" />
                </div>
                <div className="landing-shade" />
            </div>
            <Container className="landing-text">
                <h2 className="fl-name">Contact</h2>
                <a href={`mailto:${site.email}`} className="landing-mail">{site.email}</a>
                <div className="mt-4 flex flex-wrap gap-x-7">
                    <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    <a href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                </div>
                <p className="landing-sign">
                    <span className="font-semibold text-white">{site.name}</span>
                    <span>{site.title}</span>
                </p>
            </Container>
        </footer>
    );
}
