import { cn } from '@/lib/utils';
import { useEffect, useRef, useState } from 'react';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type SidebarStore = {
    sidebarOpen: boolean;
    setSidebarOpen: (value: boolean) => void;
};

const useSidebarStore = create<SidebarStore>()(
    persist(
        (set) => ({
            sidebarOpen: typeof window === 'undefined' ? true : window.innerWidth >= 768,
            setSidebarOpen: (value) => set({ sidebarOpen: value }),
        }),
        { name: 'ist.sidebar' },
    ),
);

export default function useSidebar() {
    const { sidebarOpen, setSidebarOpen } = useSidebarStore();
    const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);
    const previousMobile = useRef(isMobile);

    useEffect(() => {
        if (typeof window !== 'undefined' && window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    }, [setSidebarOpen]);

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    useEffect(() => {
        if (previousMobile.current === isMobile) return;
        if (isMobile) setSidebarOpen(false);
        previousMobile.current = isMobile;
    }, [isMobile, setSidebarOpen]);

    const sidebarToggle = (value?: boolean) => setSidebarOpen(value !== undefined ? value : !sidebarOpen);

    return {
        sidebarOpen,
        sidebarToggle,
        isMobile,
        layout: {
            overlay: cn(
                'bg-brand/35 dark:bg-background-dark/75 fixed inset-0 z-40 opacity-100 transition-opacity duration-300 md:hidden',
                { 'pointer-events-none opacity-0': !sidebarOpen },
            ),
            gridCols: cn(
                'panel-canvas font-primary grid min-h-screen grid-rows-[5rem_1fr] transition-all duration-300 md:grid-cols-[5rem_1fr]',
                { 'md:grid-cols-[16rem_1fr]': sidebarOpen },
            ),
            sidebar: cn(
                'bg-sidebar dark:bg-sidebar-dark fixed inset-y-0 left-0 z-50 row-span-2 flex h-screen w-64 max-w-[85vw] flex-col border-r border-white/12 text-white transition-transform duration-300 ease-in-out md:sticky md:top-0 md:z-30 md:w-auto md:max-w-none md:translate-x-0',
                { 'translate-x-0': sidebarOpen, '-translate-x-full md:translate-x-0': !sidebarOpen },
            ),
            header: 'sticky top-0 z-30 min-w-0',
        },
    };
}
