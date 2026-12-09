import { cn } from '@/lib/utils';
import { useId } from 'react';

export function InputSwitch({
    label,
    description,
    checked,
    onChange,
    error,
    disabled = false,
    className = '',
}: {
    label?: string;
    description?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    error?: string;
    disabled?: boolean;
    className?: string;
}) {
    const id = useId();

    return (
        <div className={cn('flex flex-col gap-1', className)}>
            <div className={cn('flex items-start justify-between gap-3', disabled && 'opacity-55')}>
                <div className="min-w-0">
                    {label && (
                        <label htmlFor={id} className="text-foreground block text-sm font-medium dark:text-white/85">
                            {label}
                        </label>
                    )}
                    {description && (
                        <p className="text-foreground-muted mt-0.5 text-xs leading-relaxed dark:text-white/45">{description}</p>
                    )}
                </div>
                <button
                    id={id}
                    type="button"
                    role="switch"
                    aria-checked={checked}
                    disabled={disabled}
                    onClick={() => onChange(!checked)}
                    className={cn(
                        'relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-sm border transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-brand-accent/30 focus-visible:outline-none disabled:cursor-not-allowed',
                        checked
                            ? 'border-brand-accent bg-brand-accent'
                            : 'border-border-soft bg-foreground/10 dark:border-white/15 dark:bg-white/10',
                    )}
                >
                    <span
                        className={cn(
                            'pointer-events-none inline-block size-5 rounded-[1px] bg-white shadow transition-transform duration-200',
                            checked ? 'translate-x-5' : 'translate-x-0',
                        )}
                    />
                </button>
            </div>
            {error && <p className="text-[0.625rem] text-red-600 dark:text-red-400">{error}</p>}
        </div>
    );
}
