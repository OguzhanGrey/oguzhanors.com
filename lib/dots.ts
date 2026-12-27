import { ramp } from "@/lib/scroll";

/*
 * The thread of the home page stage: 530 dots, one per report in the NLP project.
 * They leave the rocket as its trail, then the same dots become folds, classes,
 * software layers and a lock. Shapes live in a 400 by 360 box.
 */
const COUNT = 530;
const FOLDS = 5;
// Real class sizes of the data set. x and y are the centre of each cluster.
const TYPES = [
    { name: "Fall", size: 215, x: 95, y: 84 },
    { name: "Struck-by", size: 117, x: 300, y: 84 },
    { name: "Caught-in", size: 118, x: 95, y: 266 },
    { name: "Electrocution", size: 80, x: 300, y: 266 },
];
const SPREAD = 5.5;
const LAYERS = ["React", "REST API", "PostgreSQL"];
const HOT = [255, 148, 61]; // --accent in app/globals.css

type Dot = { x: number; y: number; hot?: boolean };

// Fixed pseudo-random numbers, so every visit draws the same picture.
const noise = (n: number) => {
    const s = Math.sin(n * 127.1) * 43758.5453;
    return s - Math.floor(s);
};
const each = (f: (i: number) => Dot) => Array.from({ length: COUNT }, (_, i) => f(i));

const folds = each((i) => {
    const n = Math.floor(i / FOLDS);
    return { x: 15 + (i % FOLDS) * 78 + (n % 6) * 11, y: 82 + Math.floor(n / 6) * 13 };
});

const classes = TYPES.flatMap((type, kind) =>
    Array.from({ length: type.size }, (_, n): Dot => {
        const r = SPREAD * Math.sqrt(n + 0.5);
        return { x: type.x + r * Math.cos(n * 2.39996), y: type.y + r * Math.sin(n * 2.39996), hot: kind === 0 };
    })
);

// A page, lines of code and a table, each drawn on a 20 by 12 grid.
const CODE = [9, 15, 12, 17, 8, 14];
const layers = [
    (a: number, b: number) => a === 0 || a === 19 || b === 0 || b === 11 || (b > 3 && b < 8 && a % 6 > 1 && a < 18),
    (a: number, b: number) => b % 2 === 0 && a > (b % 4) && a < 2 + CODE[b / 2],
    (a: number, b: number) => b % 3 === 0 || b === 11 || a === 0 || a === 6 || a === 13 || a === 19,
].map((on) => {
    const cells: [number, number][] = [];
    for (let b = 0; b < 12; b++) for (let a = 0; a < 20; a++) if (on(a, b)) cells.push([a, b]);
    return cells;
});
const LAYER_Y = [62, 178, 294];
const stack = each((i) => {
    // The last 50 dots are the request that runs through all three layers.
    if (i >= 480) return { x: 158, y: LAYER_Y[0] + ((i - 480) / 49) * (LAYER_Y[2] - LAYER_Y[0]), hot: true };
    const layer = i % 3;
    const cells = layers[layer];
    const [a, b] = cells[Math.floor(i / 3) % cells.length];
    const u = (a - 9.5) * 9.4;
    const w = (b - 5.5) * 11;
    return { x: 158 + (u - w) * 0.87, y: LAYER_Y[layer] + (u + w) * 0.32 };
});

const lock = each((i) => {
    if (i < 380) {
        const x = 105 + (i % 20) * 10;
        const y = 162 + Math.floor(i / 20) * 10;
        return { x, y, hot: Math.hypot(x - 200, y - 236) < 20 || (Math.abs(x - 200) < 8 && y > 236 && y < 290) };
    }
    const r = 60 + ((i - 380) % 3) * 10;
    const legs = 34;
    const s = (Math.floor((i - 380) / 3) / 49) * (Math.PI * r + legs * 2);
    if (s < legs) return { x: 200 - r, y: 150 - s };
    if (s > legs + Math.PI * r) return { x: 200 + r, y: 116 + (s - legs - Math.PI * r) };
    const angle = Math.PI + (s - legs) / r;
    return { x: 200 + r * Math.cos(angle), y: 116 + r * Math.sin(angle) };
});

/** Stage progress at which the dots leave one shape and have settled in the next. */
const SHAPES = [
    { dots: folds, from: 0.33, to: 0.42 },
    { dots: classes, from: 0.51, to: 0.59 },
    { dots: stack, from: 0.67, to: 0.75 },
    { dots: lock, from: 0.83, to: 0.91 },
];

/** trail(e) gives the rocket's tail in pixels at stage progress e. */
export function drawDots(canvas: HTMLCanvasElement, p: number, trail: (e: number) => { x: number; y: number }) {
    const c = canvas.getContext("2d");
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!c || !w) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);
    if (p < 0.25) return;

    const small = w < 1024;
    const k = small ? Math.min(w * 0.9, h * 0.54) / 400 : Math.min(w * 0.38, h * 0.8) / 400;
    const left = small ? (w - 400 * k) / 2 : w - 400 * k - Math.max(16, (w - 1280) / 2 + 48);
    const top = small ? h * 0.1 : (h - 360 * k) / 2;

    const turn = Math.min(FOLDS - 1, Math.floor(ramp(p, 0.42, 0.52) * FOLDS));
    const open = (1 - ramp(p, 0.92, 0.96)) * 26;

    for (let i = 0; i < COUNT; i++) {
        // Released from the tail one after another while the rocket climbs away.
        const e = small ? 0.31 + (i / COUNT) * 0.05 : 0.25 + (i / COUNT) * 0.11;
        const alpha = ramp(p, e, e + 0.015);
        if (alpha === 0) continue;
        const tail = trail(e);
        const age = p - e;
        let x = tail.x + (noise(i + 1) - 0.5) * h * (0.02 + age * 0.9);
        let y = tail.y + noise(i + 900) * h * 0.1 + age * h * 1.6;
        let hot = 0;

        SHAPES.forEach((shape, s) => {
            const late = noise(i + 40 * s) * 0.025;
            const t = ramp(p, shape.from + late, shape.to - 0.025 + late);
            if (t === 0) return;
            const d = shape.dots[i];
            const isHot = shape.dots === folds ? i % FOLDS === turn : d.hot;
            const lift = shape.dots === lock && i >= 380 ? open : 0;
            x += (left + d.x * k - x) * t;
            y += (top + (d.y - lift) * k - y) * t;
            hot += ((isHot ? 1 : 0) - hot) * t;
        });

        const [r, g, b] = HOT.map((v) => Math.round(255 + (v - 255) * hot));
        c.fillStyle = `rgba(${r},${g},${b},${(alpha * (0.68 + hot * 0.32)).toFixed(3)})`;
        c.beginPath();
        c.arc(x, y, Math.max(1.5, 3.3 * k), 0, 7);
        c.fill();
    }

    const label = (text: string, x: number, y: number, show: number, isHot = false, centre = false) => {
        if (show === 0) return;
        c.textAlign = centre ? "center" : "left";
        c.fillStyle = isHot ? `rgba(${HOT.join()},${show})` : `rgba(255,255,255,${show * 0.8})`;
        c.fillText(text, left + x * k, top + y * k);
    };
    c.font = `600 ${Math.max(12, 16 * k)}px ${getComputedStyle(canvas).fontFamily}`;
    const during = (a: number, b: number) => ramp(p, a, a + 0.02) * (1 - ramp(p, b, b + 0.02));
    for (let f = 0; f < FOLDS; f++) label(f === turn ? "Test" : "Train", 11 + f * 78, 58, during(0.4, 0.5), f === turn);
    TYPES.forEach((t, i) =>
        label(`${t.name} ${t.size}`, t.x, t.y + SPREAD * Math.sqrt(t.size) + 20, during(0.57, 0.66), i === 0, true)
    );
    LAYERS.forEach((t, i) => label(t, 306, LAYER_Y[i] + 5, during(0.73, 0.82)));
}
