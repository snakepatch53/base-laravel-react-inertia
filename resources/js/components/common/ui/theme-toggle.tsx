import { useAppearance } from '@/hooks/common/use-appearance';
import { cn } from '@/lib/utils';

export function ThemeToggle({
    variant = 'default',
    compact = false,
    className = '',
}: {
    variant?: 'default' | 'sidebar';
    compact?: boolean;
    className?: string;
}) {
    const { appearance, updateAppearance, appearances } = useAppearance();
    const isSidebar = variant === 'sidebar';

    return (
        <div
            className={cn(
                'flex items-center gap-0.5 rounded-sm border p-0.5',
                isSidebar ? 'border-white/12 bg-black/20' : 'border-border-soft bg-background-alt/60 dark:border-white/10 dark:bg-white/5',
                className,
            )}
            role="group"
            aria-label="Tema de la interfaz"
        >
            {appearances.map(({ key, label, icon: Icon }) => {
                const active = appearance === key;
                const text = key === 'system' ? 'Auto' : label;

                return (
                    <button
                        key={key}
                        type="button"
                        aria-label={`Tema ${label}`}
                        aria-pressed={active}
                        title={label}
                        onClick={() => updateAppearance(key)}
                        className={cn(
                            'relative flex h-8 items-center justify-center gap-1.5 rounded-sm text-[0.625rem] font-bold tracking-[0.08em] uppercase transition-colors',
                            compact ? 'w-8 px-0' : 'flex-1 px-1.5',
                            isSidebar
                                ? active
                                    ? 'bg-white/15 text-white'
                                    : 'text-white/55 hover:bg-white/8 hover:text-white'
                                : active
                                  ? 'text-brand bg-white dark:bg-white/12 dark:text-white'
                                  : 'text-foreground-muted hover:bg-white/70 hover:text-foreground dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white',
                        )}
                    >
                        <Icon
                            className={cn(
                                'size-3.5 shrink-0',
                                isSidebar && active && 'text-brand-secondary',
                                !isSidebar && active && 'text-brand-accent-deep dark:text-brand-secondary',
                            )}
                        />
                        {isSidebar && !compact && <span>{text}</span>}
                    </button>
                );
            })}
        </div>
    );
}
