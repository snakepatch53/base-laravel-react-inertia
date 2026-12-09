import { type ClassValue, clsx } from 'clsx';
import { flushSync } from 'react-dom';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function asset(path: string) {
    return `/storage/${path}`;
}

export function statics(path: string) {
    return `/statics/${path}`;
}

export function fastTry(f) {
    try {
        return f();
    } catch {
        return false;
        /* ignore */
    }
}

export function animate(callback: (params?: unknown) => void, params?: unknown) {
    if (globalThis?.document === undefined) callback(params);
    if ('startViewTransition' in document) document.startViewTransition(() => flushSync(() => callback(params)));
    else callback(params);
}

// dates
export function getDiffNowYears(date: string | Date) {
    const startDate = new Date(date);
    const currentDate = new Date();
    return currentDate.getFullYear() - startDate.getFullYear();
}
