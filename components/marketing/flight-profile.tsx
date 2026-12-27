const PATH = "M28 280 C48 240 58 210 70 170 C88 105 118 40 160 40 C190 40 205 75 245 190 L372 280";

const states: { name: string; x: number; y: number; tx: number; ty: number; anchor: "start" | "middle" | "end" }[] = [
    { name: "PAD", x: 28, y: 280, tx: 22, ty: 302, anchor: "start" },
    { name: "BOOST", x: 52, y: 225, tx: 66, ty: 230, anchor: "start" },
    { name: "COAST", x: 106, y: 80.6, tx: 120, ty: 92, anchor: "start" },
    { name: "APOGEE", x: 160, y: 40, tx: 160, ty: 24, anchor: "middle" },
    { name: "DROGUE", x: 198.75, y: 71.9, tx: 213, ty: 73, anchor: "start" },
    { name: "MAIN", x: 308.5, y: 235, tx: 321, ty: 230, anchor: "start" },
    { name: "LANDED", x: 372, y: 280, tx: 378, ty: 302, anchor: "end" },
];

/** The seven flight states of the Titan flight computer, drawn on an altitude curve. */
export function FlightProfile() {
    return (
        <figure className="w-full max-w-xl">
            <svg
                viewBox="0 0 400 312"
                className="w-full h-auto"
                role="img"
                aria-label="Altitude over time with seven flight states: pad, boost, coast, apogee, drogue descent, main descent, landed"
            >
                {[80, 130, 180, 230].map((y) => (
                    <line key={y} x1="12" x2="388" y1={y} y2={y} className="stroke-white/[0.06]" />
                ))}
                <line x1="12" x2="388" y1="280" y2="280" className="stroke-white/25" />
                <path d={PATH} fill="none" strokeWidth="2" strokeLinejoin="round" className="stroke-accent" />
                {states.map((s) => (
                    <g key={s.name}>
                        <circle cx={s.x} cy={s.y} r="4" strokeWidth="2" className="fill-background stroke-accent" />
                        <text x={s.tx} y={s.ty} textAnchor={s.anchor} className="fill-white/80 font-mono text-[12px]">
                            {s.name}
                        </text>
                    </g>
                ))}
                <circle r="5" className="flight-dot fill-white" style={{ offsetPath: `path("${PATH}")` }} />
            </svg>
            <figcaption className="mt-3 text-sm text-white/60">
                The seven states of the Titan flight computer. Not to scale.
            </figcaption>
        </figure>
    );
}
