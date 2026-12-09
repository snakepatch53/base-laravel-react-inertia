import { FormField } from '@/components/common/ui/form-field';
import { cn } from '@/lib/utils';
import { ImagePlus } from 'lucide-react';
import { useRef, useState } from 'react';

export function ImageUpload({
    label,
    currentUrl,
    value,
    onChange,
    error,
    tone = 'light',
    disabled = false,
    className = '',
}: {
    label?: string;
    currentUrl?: string;
    value?: File | null;
    onChange: (file: File | null) => void;
    error?: string;
    tone?: 'light' | 'dark';
    disabled?: boolean;
    className?: string;
}) {
    const inputRef = useRef<HTMLInputElement | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [dragging, setDragging] = useState(false);

    const select = (file: File | null) => {
        onChange(file);
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setPreview(String(reader.result));
            reader.readAsDataURL(file);
        } else {
            setPreview(null);
        }
    };

    const shown = preview || currentUrl;

    return (
        <FormField label={label} error={error} className={className}>
            <label
                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(event) => {
                    event.preventDefault();
                    setDragging(false);
                    const file = event.dataTransfer.files[0];
                    if (file) select(file);
                }}
                className={cn(
                    'group relative flex aspect-square w-full max-w-48 cursor-pointer items-center justify-center overflow-hidden border border-dashed transition-colors',
                    tone === 'dark'
                        ? 'border-white/15 bg-sidebar hover:border-brand-secondary'
                        : 'panel-grid-paper border-border-soft bg-background-alt/40 hover:border-brand-accent dark:border-white/15 dark:bg-white/5 dark:hover:border-brand-secondary',
                    dragging && 'border-brand-accent dark:border-brand-accent',
                    disabled && 'pointer-events-none opacity-55',
                )}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    disabled={disabled}
                    className="hidden"
                    onChange={(event) => select(event.target.files?.[0] ?? null)}
                />
                {shown ? (
                    <img src={shown} alt={label || 'Imagen'} className="size-full object-contain p-2" />
                ) : (
                    <div className="flex flex-col items-center gap-2 p-4 text-center">
                        <ImagePlus className={tone === 'dark' ? 'size-6 text-white/45' : 'text-foreground-muted size-6 dark:text-white/35'} />
                        <span className={tone === 'dark' ? 'text-xs text-white/50' : 'text-foreground-muted text-xs dark:text-white/40'}>Sin imagen</span>
                    </div>
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-brand/75 text-[0.625rem] font-bold tracking-[0.12em] text-white uppercase opacity-0 transition-opacity group-hover:opacity-100">
                    Cambiar imagen
                </span>
            </label>
            {value && !disabled && (
                <button
                    type="button"
                    onClick={() => select(null)}
                    className="text-foreground-muted hover:text-red-600 mt-1 text-[0.625rem] font-bold tracking-[0.1em] uppercase dark:text-white/40 dark:hover:text-red-400"
                >
                    Quitar selección
                </button>
            )}
        </FormField>
    );
}
