import { cn } from '@/lib/utils';
import { Minus, Plus } from 'lucide-react';
import { useId } from 'react';
import { FormField } from './form-field';

export function InputNumber({
    label,
    value,
    onChange,
    min,
    max,
    step = 1,
    error,
    hint,
    disabled = false,
    required = false,
    placeholder,
    suffix,
    className = '',
}: {
    label?: string;
    value: string | number | null | undefined;
    onChange: (value: string) => void;
    min?: number;
    max?: number;
    step?: number;
    error?: string;
    hint?: string;
    disabled?: boolean;
    required?: boolean;
    placeholder?: string;
    suffix?: string;
    className?: string;
}) {
    const id = useId();
    const parsed = value === '' || value === null || value === undefined ? null : Number(value);
    const current = parsed !== null && Number.isFinite(parsed) ? parsed : null;

    const clamp = (next: number) => {
        let result = next;
        if (min !== undefined) result = Math.max(min, result);
        if (max !== undefined) result = Math.min(max, result);
        return result;
    };

    const stepBy = (direction: -1 | 1) => {
        const base = current ?? min ?? 0;
        onChange(String(clamp(base + direction * step)));
    };

    return (
        <FormField label={label} htmlFor={id} error={error} hint={hint} required={required} disabled={disabled} className={className}>
            <div
                className={cn(
                    'border-border-soft flex h-11 overflow-hidden rounded-sm border bg-white transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/15 dark:border-white/15 dark:bg-white/5',
                    disabled && 'opacity-55',
                )}
            >
                <button
                    type="button"
                    aria-label="Restar"
                    onClick={() => stepBy(-1)}
                    disabled={disabled || (min !== undefined && current !== null && current <= min)}
                    className="text-foreground-muted hover:bg-background-alt hover:text-foreground flex w-10 shrink-0 items-center justify-center border-r border-border-soft transition-colors disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/10 dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
                >
                    <Minus className="size-3.5" />
                </button>
                <input
                    id={id}
                    type="number"
                    inputMode="numeric"
                    value={value ?? ''}
                    min={min}
                    max={max}
                    step={step}
                    placeholder={placeholder}
                    disabled={disabled}
                    required={required}
                    onChange={(event) => onChange(event.target.value)}
                    className="text-foreground placeholder:text-foreground-muted/60 min-w-0 flex-1 bg-transparent px-2 text-center text-sm outline-none [appearance:textfield] dark:text-white dark:placeholder:text-white/35 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                />
                {suffix && <span className="text-foreground-muted flex items-center pr-2 text-xs dark:text-white/40">{suffix}</span>}
                <button
                    type="button"
                    aria-label="Sumar"
                    onClick={() => stepBy(1)}
                    disabled={disabled || (max !== undefined && current !== null && current >= max)}
                    className="text-foreground-muted hover:bg-background-alt hover:text-foreground flex w-10 shrink-0 items-center justify-center border-l border-border-soft transition-colors disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/10 dark:text-white/50 dark:hover:bg-white/5 dark:hover:text-white"
                >
                    <Plus className="size-3.5" />
                </button>
            </div>
        </FormField>
    );
}
