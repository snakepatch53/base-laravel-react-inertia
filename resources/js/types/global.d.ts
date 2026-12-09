import type { FormDataConvertible } from '@inertiajs/core';
import type { route as routeFn } from 'ziggy-js';

declare module 'ziggy-js' {
    interface TypeConfig {
        strictRouteNames: true;
    }
}

declare global {
    const route: typeof routeFn;
}

export type FormDataType<T> = Record<T, FormDataConvertible>;
