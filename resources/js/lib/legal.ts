import type { InfoT } from '@/types';

export type LegalPlaceholders = {
    name: string;
    address: string;
    email: string;
    phone: string;
    website: string;
};

export function getLegalPlaceholders(info: InfoT): LegalPlaceholders {
    const website = typeof window !== 'undefined' ? window.location.origin : 'https://toproofingsolutions.com';
    return {
        name: info.name,
        address: info.address,
        email: info.email,
        phone: info.phone,
        website,
    };
}

export const LEGAL_LAST_UPDATED = 'July 9, 2026';
