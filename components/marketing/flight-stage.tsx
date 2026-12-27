"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { AREAS, type AreaId } from "@/lib/areas";
import { drawDots } from "@/lib/dots";
import { followScroll, ramp, track } from "@/lib/scroll";

/** Visible range of each scene in stage progress: fade in, hold, fade out. */
const WINDOWS: Record<AreaId, [number, number]> = {
    embedded: [0.16, 0.29],
    data: [0.41, 0.5],
    ml: [0.58, 0.66],
    web: [0.74, 0.82],
    security: [0.9, 2],
};

export function FlightStage({ children }: { children: ReactNode }) {
    const stage = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = stage.current;
        if (!root) return;
        const el = (name: string) => root.querySelector<HTMLElement>(`[data-l="${name}"]`)!;
        const [field, high, dust, rail, smoke, rocket, flame, hero, night, shade] = [
            "field", "high", "dust", "rail", "smoke", "rocket", "flame", "hero", "night", "shade",
        ].map(el);
        const scenes = Array.from(root.querySelectorAll<HTMLElement>("[data-area]"));
        const dots = root.querySelector<HTMLCanvasElement>("[data-dots]")!;

        const draw = (p: number) => {
            const small = window.innerWidth < 1024;
            // Same value as --r in flight.css, in svh.
            const r = !small ? 60 : window.innerWidth < 640 && window.innerHeight <= 740 ? 25 : 31;
            const lift = ramp(p, 0.05, 0.27, "in");
            const fall = `translate3d(0, ${lift * 150}%, 0)`;
            field.style.transform = fall;
            rail.style.transform = `translate3d(0, ${lift * 260}svh, 0)`;
            shade.style.opacity = `${0.3 + ramp(p, 0.08, 0.2) * 0.7}`;
            dust.style.transform = `translate3d(0, ${lift * 125}svh, 0) scale(${0.25 + ramp(p, 0.02, 0.14) * 1.15})`;
            dust.style.opacity = `${ramp(p, 0.015, 0.05)}`;

            high.style.opacity = `${ramp(p, 0.15, 0.27)}`;
            high.style.transform = `translate3d(0, ${track(p, [[0.15, -13], [0.55, 0], [1, -9]])}%, 0) scale(${1 + ramp(p, 0.6, 1) * 0.12})`;

            // The rocket: climbs to frame centre, holds for the first scene, then leaves upwards.
            const climb = (at: number) =>
                track(at, small ? [[0.04, 0], [0.17, -46], [0.29, -43]] : [[0.04, 0], [0.17, -22], [0.29, -17]]) -
                ramp(at, 0.29, 0.38, "in") * 110;
            const y = climb(p);
            const size = track(p, [[0.05, 1], [0.18, small ? 1.2 : 0.82]]);
            rocket.style.transform = `translate3d(0, ${y}svh, 0) scale(${size})`;
            const burn = ramp(p, 0.015, 0.05) * (1 - ramp(p, 0.37, 0.39));
            flame.style.transform = `scale(${0.6 + burn * 0.4}, ${burn})`;
            flame.style.opacity = `${Math.min(1, burn * 2)}`;
            smoke.style.transform = `translate3d(0, ${y + ((size - 1) * r) / 2}svh, 0) scaleY(${ramp(p, 0.04, 0.2)})`;
            smoke.style.opacity = `${ramp(p, 0.04, 0.09) * (1 - ramp(p, 0.31, 0.38))}`;

            // Its trail is the data that the rest of the stage is about.
            const px = window.innerHeight / 100;
            const x = rocket.offsetLeft + rocket.offsetWidth / 2;
            const tail = 100 - (small ? 4 : 9) - r / 2 + (size * r) / 2;
            drawDots(dots, p, (at) => ({ x, y: (tail + climb(at)) * px }));

            // The sky goes dark once the rocket has left; the dots play on it.
            night.style.opacity = `${ramp(p, 0.29, 0.39) * 0.86}`;

            const gone = ramp(p, 0.05, 0.14);
            hero.style.opacity = `${1 - gone}`;
            hero.style.transform = `translate3d(0, ${gone * -9}svh, 0)`;
            hero.style.visibility = gone === 1 ? "hidden" : "visible";

            for (const c of scenes) {
                const [a, b] = WINDOWS[c.dataset.area as AreaId];
                const show = ramp(p, a - 0.025, a + 0.005) * (1 - ramp(p, b, b + 0.025));
                c.style.opacity = `${show}`;
                c.style.visibility = show > 0 ? "visible" : "hidden";
                c.style.transform = `translate3d(0, ${(1 - ramp(p, a - 0.025, a + 0.015)) * 28 - ramp(p, b, b + 0.025) * 20}px, 0)`;
            }
        };

        return followScroll(
            root,
            () => -root.getBoundingClientRect().top / Math.max(1, root.offsetHeight - window.innerHeight),
            draw
        );
    }, []);

    return (
        <section ref={stage} data-stage className="flight" aria-label="Introduction and skills">
            <div className="flight-view">
                <div className="fl-scene" aria-hidden="true">
                    <picture data-l="field" className="fl-photo fl-field">
                        <source media="(max-aspect-ratio: 1/1)" srcSet="/flight/field-tall.webp" />
                        <img src="/flight/field.webp" alt="" fetchPriority="high" />
                    </picture>
                    <picture data-l="high" className="fl-photo fl-high">
                        <source media="(max-aspect-ratio: 1/1)" srcSet="/flight/high-tall.webp" />
                        <img src="/flight/high.webp" alt="" fetchPriority="low" />
                    </picture>
                    <img data-l="rail" className="fl-rail" src="/flight/rail.webp" alt="" />
                    <img data-l="smoke" className="fl-smoke" src="/flight/smoke.webp" alt="" />
                    <div data-l="rocket" className="fl-rocket">
                        <div data-l="flame" className="fl-flame"><img src="/flight/flame.webp" alt="" /></div>
                        <img src="/flight/rocket.webp" alt="" fetchPriority="high" />
                    </div>
                    <img data-l="dust" className="fl-dust" src="/flight/dust.webp" alt="" />
                    <div data-l="night" className="fl-night" />
                    <div data-l="shade" className="fl-shade" />
                </div>

                <canvas data-dots className="fl-dots" aria-hidden="true" />

                <div data-l="hero" className="fl-hero">{children}</div>

                <ol className="fl-captions">
                    {AREAS.map((area) => (
                        <li key={area.id} data-area={area.id}>
                            <div className="fl-copy">
                                <h2 className="fl-name">{area.name}</h2>
                                <p className="fl-text">{area.text}</p>
                                <Link href={area.href} className="fl-link">{area.link}</Link>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
