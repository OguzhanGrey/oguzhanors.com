/**
 * Home page stage: one scene per skill area, in the order data travels:
 * measured, sorted, learned from, shipped, protected.
 * Keep the facts in step with lib/profile.ts and content/projects.
 */
export const AREAS = [
    { id: "embedded", name: "Embedded", text: "C and C++ on STM32 with FreeRTOS. Flight software, sensors and LoRa telemetry.", href: "/projects/dephro-rocket", link: "Dephro Rocket" },
    { id: "data", name: "Data", text: "Python and SQL. 530 accident reports, and every model tested on the same five folds.", href: "/projects/osha-accident-classification", link: "How I compared them" },
    { id: "ml", name: "AI & ML", text: "NLP, LLMs and RAG. This project reads accident reports and predicts the accident type.", href: "/projects/osha-accident-classification", link: "NLP project" },
    { id: "web", name: "Full-stack", text: "Next.js, React and NestJS on PostgreSQL. At SoftApp I built features and REST APIs.", href: "/about", link: "Work experience" },
    { id: "security", name: "Security", text: "Cybersecurity training in the Siber Vatan program, still ongoing.", href: "/about", link: "Education" },
] as const;

export type AreaId = (typeof AREAS)[number]["id"];
