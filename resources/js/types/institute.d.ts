export type ImageItem = {
    id: number;
    name: string;
    alt: string;
    url: string;
    date?: string | null;
};

export type InstituteInfo = {
    name: string;
    logo: string;
    logo_dark: string;
    favicon: string;
    favicon_dark: string;
    phone?: string;
    email?: string;
    address?: string;
    [key: string]: unknown;
};

export type BlogPost = {
    id: number;
    title: string;
    slug: string;
    author: string;
    description: string | null;
    content: string | null;
    tags: string | null;
    tags_list: string[];
    image_id: number;
    image?: ImageItem | null;
    created_at: string;
    updated_at: string;
};

export type DocSummary = {
    slug: string;
    title: string;
    description: string;
};

export type DocGroup = {
    title: string;
    docs: DocSummary[];
};

export type TocItem = {
    id: string;
    title: string;
    level: number;
};

export type Doc = {
    slug: string;
    title: string;
    group: string;
    order: number;
    description: string;
    content: string;
    toc: TocItem[];
};

export type DocLink = {
    slug: string;
    title: string;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    total: number;
    from: number | null;
    to: number | null;
    prev_page_url: string | null;
    next_page_url: string | null;
    links: { url: string | null; label: string; active: boolean }[];
};
