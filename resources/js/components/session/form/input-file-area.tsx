import { FormField } from '@/components/common/ui/form-field';
import { cn } from '@/lib/utils';
import type { FileAreaValueT } from '@/types';
import { ImagePlus, Trash2 } from 'lucide-react';
import { useRef, useState } from 'react';

export function InputFileArea({
    label = 'Imágenes',
    value,
    onChange,
    error,
    accept = 'image/*',
    multiple = true,
    disabled = false,
    className = '',
}: {
    label?: string;
    value: FileAreaValueT[];
    onChange: (value: FileAreaValueT[]) => void;
    error?: string;
    accept?: string;
    multiple?: boolean;
    disabled?: boolean;
    className?: string;
}) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [dragging, setDragging] = useState(false);

    const addFiles = (files: File[]) => {
        const existing = value.filter((item) => item.file);
        const all = [...existing.map((item) => item.file!), ...files];
        const unique = all.filter(
            (file, index, list) =>
                index === list.findIndex((other) => other.name === file.name && other.size === file.size && other.lastModified === file.lastModified),
        );
        const next = unique.map((file) => {
            const current = value.find((item) => item.file?.name === file.name && item.file?.size === file.size);
            if (current) return current;
            return {
                id: crypto.randomUUID(),
                name: file.name.replace(/\.[^/.]+$/, ''),
                type: file.type,
                previewUrl: URL.createObjectURL(file),
                file,
            } satisfies FileAreaValueT;
        });
        onChange(next);
    };

    return (
        <FormField label={label} error={error} disabled={disabled} className={className}>
            <label
                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={(event) => {
                    event.preventDefault();
                    if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false);
                }}
                onDrop={(event) => {
                    event.preventDefault();
                    setDragging(false);
                    addFiles(Array.from(event.dataTransfer.files));
                }}
                className={cn(
                    'panel-grid-paper border-border-soft bg-background-alt/40 hover:border-brand-accent dark:hover:border-brand-secondary relative flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed p-5 text-center transition-colors dark:border-white/15 dark:bg-white/5',
                    dragging && 'border-brand-accent dark:border-brand-accent',
                    disabled && 'pointer-events-none opacity-55',
                )}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept={accept}
                    multiple={multiple}
                    disabled={disabled}
                    className="hidden"
                    onChange={(event) => {
                        if (event.target.files?.length) addFiles(Array.from(event.target.files));
                        event.target.value = '';
                    }}
                />
                <ImagePlus className="text-foreground-muted size-6 dark:text-white/35" />
                <p className="text-foreground-muted text-xs dark:text-white/45">
                    Arrastrá tus imágenes o <span className="text-brand-accent-deep underline dark:text-brand-secondary">elegí archivos</span>
                </p>
            </label>

            {value.length > 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                    {value.map((item) => (
                        <div key={item.id} className="border-border-soft flex gap-3 rounded-sm border p-2 dark:border-white/10">
                            <img src={item.previewUrl} alt={item.name} className="size-16 shrink-0 rounded-sm object-cover" />
                            <div className="flex min-w-0 flex-1 flex-col gap-1">
                                <input
                                    value={item.name}
                                    onChange={(event) => onChange(value.map((current) => (current.id === item.id ? { ...current, name: event.target.value } : current)))}
                                    placeholder="Nombre de la imagen"
                                    className="text-foreground placeholder:text-foreground-muted/60 border-border-soft h-8 rounded-sm border bg-white px-2 text-xs outline-none focus:border-brand dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-white/35"
                                />
                                <button
                                    type="button"
                                    onClick={() => onChange(value.filter((current) => current.id !== item.id))}
                                    className="text-foreground-muted inline-flex items-center gap-1 text-[0.625rem] font-bold tracking-[0.1em] uppercase transition-colors hover:text-red-600 dark:text-white/40 dark:hover:text-red-400"
                                >
                                    <Trash2 className="size-3" /> Quitar
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </FormField>
    );
}
