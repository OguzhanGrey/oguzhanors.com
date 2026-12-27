import Link from "next/link";

export interface TimelineItem {
    role: string;
    place: string;
    period: string;
    text: string;
    href?: string;
}

export function Timeline({ items }: { items: TimelineItem[] }) {
    return (
        <ul>
            {items.map((item) => (
                <li
                    key={`${item.place}-${item.period}`}
                    className="grid gap-x-10 gap-y-1 border-t border-white/10 py-6 md:grid-cols-[11rem_1fr]"
                >
                    <p className="text-sm leading-7 text-white/75">{item.period}</p>
                    <div>
                        <h3 className="text-lg font-semibold text-white">{item.role}</h3>
                        <p className="text-white/80">{item.place}</p>
                        {item.text && <p className="mt-2 max-w-2xl leading-relaxed text-white/80">{item.text}</p>}
                        {item.href && (
                            <Link
                                href={item.href}
                                className="mt-2 inline-block py-1 text-sm text-accent underline underline-offset-4 hover:text-white"
                            >
                                About {item.place.split(",")[0]}
                            </Link>
                        )}
                    </div>
                </li>
            ))}
        </ul>
    );
}
