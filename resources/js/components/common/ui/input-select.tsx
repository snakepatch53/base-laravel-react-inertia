import { cn } from '@/lib/utils';
import { Check, ChevronDown, Search, type LucideIcon } from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { FormField } from './form-field';

export type InputSelectOption = {
    value: string | number;
    label: string;
    icon?: LucideIcon;
    disabled?: boolean;
};

export function InputSelect({
    label,
    error,
    hint,
    options,
    value,
    onChange,
    placeholder = 'Seleccioná una opción',
    disabled = false,
    required = false,
    searchable = false,
    className = '',
}: {
    label?: string;
    error?: string;
    hint?: string;
    options: InputSelectOption[];
    value: string | number | null | undefined;
    onChange: (value: string | number) => void;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    searchable?: boolean;
    className?: string;
}) {
    const id = useId();
    const rootRef = useRef<HTMLDivElement | null>(null);
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');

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

    const selected = useMemo(() => options.find((option) => String(option.value) === String(value)), [options, value]);
    const filtered = useMemo(
        () => (search ? options.filter((option) => option.label.toLowerCase().includes(search.toLowerCase())) : options),
        [options, search],
    );

    return (
        <FormField label={label} htmlFor={id} error={error} hint={hint} required={required} disabled={disabled} className={className}>
            <div ref={rootRef} className="relative">
                <button
                    id={id}
                    type="button"
                    role="combobox"
                    aria-expanded={open}
                    aria-haspopup="listbox"
                    disabled={disabled}
                    onClick={() => setOpen((value) => !value)}
                    className={cn(
                        'border-border-soft text-foreground flex h-11 w-full items-center justify-between gap-2 rounded-sm border bg-white px-3 text-left text-sm transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15 focus:outline-none disabled:cursor-not-allowed disabled:opacity-55 dark:border-white/15 dark:bg-white/5 dark:text-white',
                        open && 'border-brand ring-2 ring-brand/15',
                    )}
                >
                    <span className={cn('flex min-w-0 items-center gap-2 truncate', !selected && 'text-foreground-muted/70 dark:text-white/35')}>
                        {selected?.icon && <selected.icon className="size-4 shrink-0" />}
                        {selected?.label || placeholder}
                    </span>
                    <ChevronDown className={cn('text-foreground-muted size-4 shrink-0 transition-transform dark:text-white/40', open && 'rotate-180')} />
                </button>

                {open && (
                    <div className="panel-sheet scroll-style absolute top-[calc(100%+4px)] left-0 z-40 flex max-h-72 w-full min-w-52 flex-col overflow-y-auto p-1.5">
                        {searchable && (
                            <div className="border-border-soft mb-1 flex items-center gap-2 border-b px-2 py-1.5 dark:border-white/10">
                                <Search className="text-foreground-muted size-3.5 shrink-0 dark:text-white/40" />
                                <input
                                    autoFocus
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    placeholder="Buscar..."
                                    className="text-foreground placeholder:text-foreground-muted/60 h-7 w-full bg-transparent text-sm outline-none dark:text-white dark:placeholder:text-white/35"
                                />
                            </div>
                        )}
                        {filtered.length === 0 && (
                            <p className="text-foreground-muted px-3 py-2 text-sm dark:text-white/45">Sin resultados.</p>
                        )}
                        {filtered.map((option) => {
                            const isSelected = String(option.value) === String(value);
                            return (
                                <button
                                    key={String(option.value)}
                                    type="button"
                                    role="option"
                                    aria-selected={isSelected}
                                    disabled={option.disabled}
                                    onClick={() => {
                                        onChange(option.value);
                                        setOpen(false);
                                        setSearch('');
                                    }}
                                    className={cn(
                                        'flex items-center gap-2 rounded-sm px-3 py-2 text-left text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-45',
                                        isSelected
                                            ? 'bg-brand-accent/10 text-foreground dark:bg-brand-accent/15 dark:text-white'
                                            : 'text-foreground-muted hover:bg-background-alt hover:text-foreground dark:text-white/55 dark:hover:bg-white/5 dark:hover:text-white',
                                    )}
                                >
                                    {option.icon && <option.icon className="size-4 shrink-0" />}
                                    <span className="flex-1 truncate">{option.label}</span>
                                    {isSelected && <Check className="text-brand-accent size-4 shrink-0" />}
                                </button>
                            );
                        })}
                    </div>
                )}
            </div>
        </FormField>
    );
}
