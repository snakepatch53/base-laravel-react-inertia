import { router } from '@inertiajs/react';
import { useCallback, useMemo, useRef } from 'react';

type Filters = Record<string, string | number | boolean | null | undefined>;

export default function useListFilters(routeName: Parameters<typeof route>[0], current: Filters = {}, debounce: Record<string, number> = {}) {
    const timers = useRef<Record<string, ReturnType<typeof setTimeout> | undefined>>({});
    const currentRef = useRef(current);
    currentRef.current = current;

    const visit = useCallback(
        (next: Filters, replace = false) => {
            const params = { ...(replace ? {} : currentRef.current) };
            Object.entries(next).forEach(([key, value]) => {
                if (value === undefined || value === null || value === '' || value === 'all') delete params[key];
                else params[key] = value;
            });
            delete params.page;
            router.get(route(routeName, params as any), {}, { preserveState: true, preserveScroll: true, replace: true });
        },
        [routeName],
    );

    const clearTimer = useCallback((field: string) => {
        const timer = timers.current[field];
        if (timer) clearTimeout(timer);
        timers.current[field] = undefined;
    }, []);

    const setFilter = useCallback(
        (field: string, value: Filters[string]) => {
            clearTimer(field);
            const delay = debounce[field];
            if (!delay) return visit({ [field]: value });
            timers.current[field] = setTimeout(() => visit({ [field]: value }), delay);
        },
        [clearTimer, debounce, visit],
    );

    const applyFilters = useCallback((next: Filters) => visit(next), [visit]);

    const resetFilters = useCallback(() => {
        Object.keys(timers.current).forEach(clearTimer);
        visit({}, true);
    }, [clearTimer, visit]);

    const debouncedFields = useMemo(() => Object.keys(debounce), [debounce]);

    return { applyFilters, setFilter, resetFilters, debouncedFields };
}
