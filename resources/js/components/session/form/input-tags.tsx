import { FormField } from '@/components/common/ui/form-field';
import { cn } from '@/lib/utils';
import { Plus, X } from 'lucide-react';
import { useState } from 'react';

function parseTags(value: string): string[] {
    return (value || '')
        .split(/[\n,]+/)
        .map((tag) => tag.trim())
        .filter(Boolean);
}

export function InputTags({
    label = 'Etiquetas',
    value = '',
    onChange,
    error,
    hint,
    action,
    disabled = false,
    placeholder = 'Escribí una etiqueta y presioná Enter',
    className = '',
}: {
    label?: string;
    value?: string;
    onChange: (value: string) => void;
    error?: string;
    hint?: string;
    action?: React.ReactNode;
    disabled?: boolean;
    placeholder?: string;
    className?: string;
}) {
    const [input, setInput] = useState('');
    const tags = parseTags(value);

    const setTags = (next: string[]) => onChange(next.join('\n'));

    const add = () => {
        const next = parseTags(input);
        if (next.length === 0) return;
        const unique = [...tags, ...next.filter((tag) => !tags.includes(tag))];
        setTags(unique);
        setInput('');
    };

    return (
        <FormField
            label={label}
            error={error}
            hint={hint}
            action={action}
            disabled={disabled}
            className={cn('lg:col-span-2', className)}
        >
            <div className="border-border-soft focus-within:border-brand flex h-11 items-center rounded-sm border bg-white pr-1.5 transition-colors dark:border-white/15 dark:bg-white/5">
                <input
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                            event.preventDefault();
                            add();
                        }
                    }}
                    placeholder={placeholder}
                    disabled={disabled}
                    className="text-foreground placeholder:text-foreground-muted/60 h-full w-full bg-transparent px-3 text-sm outline-none dark:text-white dark:placeholder:text-white/35"
                />
                <button
                    type="button"
                    onClick={add}
                    disabled={disabled}
                    aria-label="Agregar"
                    className="border-border-soft text-foreground-muted hover:border-brand-accent hover:text-brand-accent-deep flex size-8 shrink-0 items-center justify-center rounded-sm border transition-colors dark:border-white/15 dark:text-white/45 dark:hover:border-brand-secondary dark:hover:text-brand-secondary"
                >
                    <Plus className="size-4" />
                </button>
            </div>
            {tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag, index) => (
                        <button
                            key={`${tag}-${index}`}
                            type="button"
                            onClick={() => setTags(tags.filter((_, tagIndex) => tagIndex !== index))}
                            disabled={disabled}
                            className="group/tag bg-background-alt text-foreground-muted flex items-center gap-1 rounded-sm border border-dashed px-2.5 py-1 text-xs transition-colors hover:text-red-600 disabled:pointer-events-none disabled:opacity-55 dark:bg-white/5 dark:text-white/50 dark:hover:text-red-400"
                        >
                            {tag}
                            <X className="size-3 opacity-60 transition-opacity group-hover/tag:opacity-100" />
                        </button>
                    ))}
                </div>
            )}
        </FormField>
    );
}
