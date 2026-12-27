"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/container";

const navItems = [
    { name: "About", href: "/about" },
    { name: "Projects", href: "/projects" },
    { name: "Writing", href: "/writing" },
    { name: "Contact", href: "/contact" },
];

export function Navigation() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            // Over the flight scene the bar stays clear; it turns solid once the scene has passed.
            // Without the animation the text scrolls under the bar, so it is solid straight away.
            const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            const stage = still ? null : document.querySelector("[data-stage]");
            setIsScrolled(stage ? stage.getBoundingClientRect().bottom < 200 : window.scrollY > 10);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [pathname]);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 border-b py-3 transition-colors duration-300",
                isScrolled ? "border-white/10 bg-background" : "border-transparent"
            )}
        >
            <Container>
                <nav aria-label="Main" className="flex items-center justify-between gap-2">
                    <Link href="/" aria-label="Oğuzhan Örs, home" className="whitespace-nowrap rounded-sm py-2.5 text-lg font-bold tracking-tight text-white hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                        <span className="sm:hidden">O. Örs</span>
                        <span className="hidden sm:inline">Oğuzhan Örs</span>
                    </Link>
                    <ul className="-mr-2 flex items-center sm:gap-2">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
                            return (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        aria-current={isActive ? "page" : undefined}
                                        className={cn(
                                            "block rounded-md px-2 py-3 text-sm font-medium transition-colors max-[359px]:px-1 max-[359px]:text-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-3",
                                            isActive ? "text-accent" : "text-white/75 hover:text-white"
                                        )}
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>
            </Container>
        </header>
    );
}
