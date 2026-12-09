import { cn } from '@/lib/utils';
import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { IconButton } from './button';

export function Modal({
    open,
    onClose,
    title,
    description,
    children,
    footer,
    size = 'md',
    className = '',
}: {
    open: boolean;
    onClose: () => void;
    title?: string;
    description?: string;
    children: ReactNode;
    footer?: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
}) {
    useEffect(() => {
        if (!open) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
        };
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [open, onClose]);

    if (!open) return null;

    const widths = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-3xl', xl: 'max-w-5xl' };

    return createPortal(
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="bg-brand/35 dark:bg-background-dark/75 absolute inset-0 backdrop-blur-sm" onClick={onClose} />
            <div
                role="dialog"
                aria-modal="true"
                aria-label={title}
                className={cn('panel-sheet relative z-10 flex max-h-[calc(100vh-2rem)] w-full flex-col overflow-hidden', widths[size], className)}
            >
                {(title || description) && (
                    <header className="border-border-soft flex items-start justify-between gap-4 border-b p-5 dark:border-white/10">
                        <div className="min-w-0">
                            {title && (
                                <h2 className="text-brand text-xl leading-tight font-extrabold tracking-tight uppercase dark:text-white">{title}</h2>
                            )}
                            {description && <p className="text-foreground-muted mt-1 text-sm leading-relaxed dark:text-white/50">{description}</p>}
                        </div>
                        <IconButton label="Cerrar" icon={X} onClick={onClose} />
                    </header>
                )}
                <div className="scroll-style min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
                {footer && (
                    <footer className="border-border-soft flex flex-wrap justify-end gap-2 border-t p-4 dark:border-white/10">{footer}</footer>
                )}
            </div>
        </div>,
        document.body,
    );
}
