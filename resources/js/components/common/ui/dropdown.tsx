import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

const DropdownContext = createContext<{ close: () => void }>({ close: () => {} });

export function Dropdown({
    trigger,
    children,
    align = 'right',
    className = '',
    menuClassName = '',
}: {
    trigger: ReactNode;
    children: ReactNode;
    align?: 'left' | 'right';
    className?: string;
    menuClassName?: string;
}) {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (!open) return;
        const onPointerDown = (event: MouseEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('mousedown', onPointerDown);
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.removeEventListener('mousedown', onPointerDown);
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [open]);

    return (
        <div ref={rootRef} className={cn('relative inline-flex', className)}>
            <div className="inline-flex" onClick={() => setOpen((value) => !value)}>
                {trigger}
            </div>
            {open && (
                <DropdownContext.Provider value={{ close: () => setOpen(false) }}>
                    <div
                        role="menu"
                        className={cn(
                            'panel-sheet scroll-style absolute top-[calc(100%+6px)] z-50 flex max-h-[min(28rem,calc(100vh-6rem))] min-w-52 flex-col gap-0.5 overflow-y-auto p-1.5',
                            align === 'right' ? 'right-0' : 'left-0',
                            menuClassName,
                        )}
                    >
                        {children}
                    </div>
                </DropdownContext.Provider>
            )}
        </div>
    );
}

export function DropdownItem({
    icon: Icon,
    children,
    onSelect,
    onClick,
    danger = false,
    className = '',
    ...props
}: {
    icon?: LucideIcon;
    children: ReactNode;
    onSelect?: () => void;
    danger?: boolean;
    className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect'>) {
    const { close } = useContext(DropdownContext);

    return (
        <button
            type="button"
            role="menuitem"
            onClick={(event) => {
                onClick?.(event);
                if (event.defaultPrevented) return;
                onSelect?.();
                close();
            }}
            className={cn(
                'flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-sm font-medium transition-colors',
                danger
                    ? 'text-red-600 hover:bg-red-500/8 dark:text-red-400 dark:hover:bg-red-400/10'
                    : 'text-foreground-muted hover:bg-background-alt hover:text-foreground dark:text-white/60 dark:hover:bg-white/5 dark:hover:text-white',
                className,
            )}
            {...props}
        >
            {Icon && <Icon className="size-4 shrink-0" />}
            {children}
        </button>
    );
}

export function DropdownSeparator() {
    return <div className="bg-border-soft my-1 h-px dark:bg-white/10" />;
}
