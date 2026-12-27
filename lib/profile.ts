// Single source for the facts shown on the site. Keep in step with the CV and LinkedIn.
export const site = {
    url: "https://oguzhanors-com.vercel.app",
    name: "Oğuzhan Örs",
    role: "Candidate Computer Engineer",
    focus: "Embedded Software & AI/ML",
    title: "Candidate Computer Engineer | Embedded Software & AI/ML",
    description:
        "Oğuzhan Örs, computer engineering student in Aydın, Türkiye. Software lead on two TEKNOFEST rocket teams, working on STM32 flight software, telemetry, NLP and machine learning.",
    email: "oguzhanors.dev@gmail.com",
    github: "https://github.com/OguzhanGrey",
    linkedin: "https://www.linkedin.com/in/oguzhan-ors/",
    location: "Aydın, Türkiye",
};

export const experience = [
    {
        role: "Software Developer (Backend / Full-Stack)",
        place: "SoftApp",
        period: "01/2026 – 11/2026",
        text: "Built features with Next.js and TypeScript, wrote REST APIs, worked on the PostgreSQL database, and made React components with Redux. I did my internship here in July and August 2026 and then continued full-time.",
    },
    {
        role: "Instructor & Mentor (part-time)",
        place: "T3 Foundation (T3 Vakfı)",
        period: "01/2026 – Present",
        text: "I teach and mentor young students in the foundation's technology programs, with hands-on projects.",
    },
    {
        role: "Software Lead",
        place: "Dephro, TEKNOFEST rocket team",
        period: "09/2025 – 07/2026",
        text: "Led the flight software of a medium-altitude rocket. It flew and we placed 9th in Türkiye, after ranking 1st at the critical design report (KTR) stage. Invited to IREC (USA) in February 2026.",
        href: "/projects/dephro-rocket",
    },
    {
        role: "Software Lead",
        place: "Titan, TEKNOFEST rocket team",
        period: "10/2024 – 10/2025",
        text: "Led the flight computer and ground station software. We ranked 1st in Aydın at the preliminary design report (ÖTR) stage.",
        href: "/projects/titan-flight-computer",
    },
];

export const education = [
    {
        role: "B.Sc. Computer Engineering",
        place: "Adnan Menderes University",
        period: "2022 – 06/2027 (expected)",
        text: "Includes one preparatory year. GPA 3.05. Coursework: Machine Learning & NLP (term project), Numerical Analysis.",
    },
    {
        role: "Full-Stack Web Development",
        place: "GoIT",
        period: "2024 – 2025",
        text: "",
    },
    {
        role: "Siber Vatan Program",
        place: "Cybersecurity training",
        period: "Ongoing",
        text: "",
    },
];

export const thesis =
    "AI-assisted legal assessment based on the Turkish Penal Code (TCK).";

export const skills = [
    { name: "Languages", items: "C, C++, Python, Java, TypeScript, SQL" },
    { name: "Embedded", items: "STM32, FreeRTOS, bare-metal C, I2C / SPI / UART, LoRa" },
    { name: "AI / ML", items: "Machine learning, NLP, LLMs, RAG, pgvector" },
    { name: "Software", items: "Next.js, React, NestJS, PostgreSQL, Docker, Git" },
    { name: "Spoken", items: "Turkish (native), English (B2), Russian (A2)" },
];
