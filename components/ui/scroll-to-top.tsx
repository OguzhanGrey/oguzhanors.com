"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const DOTS = 24;
const ring = Array.from({ length: DOTS }, (_, i) => {
    const angle = (i / DOTS) * Math.PI * 2;
    return { x: (28 + Math.sin(angle) * 22).toFixed(2), y: (28 - Math.cos(angle) * 22).toFixed(2) };
});

/** A ring of dots that fills as the page goes by. The arrow in the middle goes back to the top. */
export function ScrollToTop() {
    const root = useRef<HTMLButtonElement>(null);
    const pathname = usePathname();

    useEffect(() => {
        const button = root.current;
        if (!button) return;
        const dots = button.querySelectorAll<SVGCircleElement>("[data-dot]");
        const here = button.querySelector<SVGGElement>("[data-here]")!;
        const phone = window.matchMedia("(max-width: 767px)");
        let frame = 0;
        let last = window.scrollY;
        let goingUp = false;

        const draw = () => {
            frame = 0;
            const y = window.scrollY;
            const length = document.documentElement.scrollHeight - window.innerHeight;
            const p = length > 0 ? Math.min(1, Math.max(0, y / length)) : 0;
            if (Math.abs(y - last) > 4) {
                goingUp = y < last;
                last = y;
            }
            // On a phone it would sit on the text, so it only shows on the way up and at the end.
            const wanted = !phone.matches || goingUp || length - y < 60;
            button.dataset.show = String(length > 500 && y > window.innerHeight * 0.4 && wanted);
            here.style.transform = `rotate(${p * 360}deg)`;
            dots.forEach((dot, i) => dot.setAttribute("fill-opacity", i / DOTS <= p ? "1" : "0.28"));
        };
        const wake = () => {
            if (!frame) frame = requestAnimationFrame(draw);
        };
        const size = new ResizeObserver(wake);

        wake();
        size.observe(document.body);
        window.addEventListener("scroll", wake, { passive: true });
        window.addEventListener("resize", wake);
        return () => {
            cancelAnimationFrame(frame);
            size.disconnect();
            window.removeEventListener("scroll", wake);
            window.removeEventListener("resize", wake);
        };
    }, [pathname]);

    return (
        <button
            ref={root}
            type="button"
            data-show="false"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label="Back to top"
            className="group invisible fixed bottom-4 right-4 z-40 h-14 w-14 translate-y-2 rounded-full bg-background/90 text-white opacity-0 transition-[opacity,transform,visibility] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent data-[show=true]:visible data-[show=true]:translate-y-0 data-[show=true]:opacity-100 motion-reduce:transition-none md:bottom-6 md:right-6"
        >
            <svg viewBox="0 0 56 56" className="h-full w-full" aria-hidden="true">
                {ring.map((dot, i) => (
                    <circle key={i} data-dot cx={dot.x} cy={dot.y} r="1.5" fill="#fff" fillOpacity="0.28" />
                ))}
                <g data-here style={{ transformOrigin: "28px 28px" }}>
                    <circle cx="28" cy="6" r="3.6" className="fill-accent" />
                </g>
                <path
                    d="M28 35V21.5M22 27.5l6-6 6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-active:-translate-y-1 motion-reduce:transition-none"
                />
            </svg>
        </button>
    );
}
