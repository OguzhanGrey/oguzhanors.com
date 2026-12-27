/** 0 before a, 1 after b, eased in between. */
export function ramp(p: number, a: number, b: number, ease: "both" | "in" | "out" = "both") {
    const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
    if (ease === "in") return t * t;
    if (ease === "out") return 1 - (1 - t) * (1 - t);
    return t * t * (3 - 2 * t);
}

/** Value along keyframes [progress, value], eased between neighbours. */
export function track(p: number, keys: [number, number][]) {
    if (p <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
        const [b, to] = keys[i];
        const [a, from] = keys[i - 1];
        if (p <= b) return from + (to - from) * ramp(p, a, b);
    }
    return keys[keys.length - 1][1];
}

/**
 * Calls draw with a smoothed 0-1 progress while the element is near the screen.
 * Does nothing when the visitor asked for reduced motion.
 */
export function followScroll(el: HTMLElement, read: () => number, draw: (p: number) => void) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let now = -1;
    let frame = 0;
    let last = 0;
    let visible = false;

    const tick = (time: number) => {
        const goal = Math.min(1, Math.max(0, read()));
        const dt = Math.min(64, time - last || 16);
        last = time;
        now = now < 0 ? goal : now + (goal - now) * (1 - Math.exp(-dt / 110));
        if (Math.abs(goal - now) < 0.0003) now = goal;
        draw(now);
        frame = now === goal ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
        if (visible && !frame) {
            last = 0;
            frame = requestAnimationFrame(tick);
        }
    };
    const seen = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wake();
    }, { rootMargin: "20%" });

    seen.observe(el);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
        seen.disconnect();
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", wake);
        window.removeEventListener("resize", wake);
    };
}
