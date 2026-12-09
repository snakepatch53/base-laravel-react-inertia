export type InfoTypeT = 'text' | 'textarea' | 'number' | 'image' | 'password' | 'tag';
export type InfoSectionT = 'assets' | 'info' | 'contact' | 'integrations' | 'additional';
export type InfoAccessT = 'unlocked' | 'unlockable' | 'locked';

export type InfosT = {
    id: number;
    label: string;
    type: InfoTypeT;
    section: InfoSectionT;
    access: InfoAccessT;
    field: string;
    value: string | File;
    formatted: string | number | string[] | null;
};

export type ImageT = {
    id: number;
    name: string;
    alt: string;
    url: string;
    date?: string;
};

export type LeadContentT = {
    name?: string;
    email?: string;
    phone?: string;
    address?: string;
    subject?: string;
    service?: string;
    servicearea?: string;
    message?: string;
    [key: string]: unknown;
};

export type LeadT = {
    id: number;
    name: string;
    content: LeadContentT;
    created_at: string;
    updated_at: string;
};

export type PostT = {
    id: number;
    title: string;
    slug: string;
    author: string;
    content: string | null;
    description: string | null;
    tags: string | null;
    tags_list: string[];
    image_id: number;
    image?: ImageT | null;
    date_str: string;
    created_at: string;
    updated_at: string;
};

export type UserT = {
    id: number;
    name: string;
    email: string;
    type: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    password?: string;
    password_confirmation?: string;
};
