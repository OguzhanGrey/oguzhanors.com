export interface BaseFrontmatter {
    title: string;
    description: string;
    date: string;
    published?: boolean;
}

export interface Post extends BaseFrontmatter {
    slug: string;
    content: string;
    tags?: string[];
    topic?: "Web";
}

export interface Project extends BaseFrontmatter {
    slug: string;
    content: string;
    category?: string;
    role?: string;
    period?: string;
    tags?: string[];
    github?: string;
    website?: string;
}
