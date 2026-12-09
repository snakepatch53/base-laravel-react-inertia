import { FormField } from '@/components/common/ui/form-field';
import useGallery from '@/hooks/session/use-gallery';
import { cn } from '@/lib/utils';
import type { ImageT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ImagePlus } from 'lucide-react';

export function InputImagePicker({
    label = 'Imagen de portada',
    value,
    onChange,
    error,
    required = false,
    className = '',
}: {
    label?: string;
    value: number | null | undefined;
    onChange: (value: number | null) => void;
    error?: string;
    required?: boolean;
    className?: string;
}) {
    const { images } = usePage<{ images: ImageT[] }>().props;
    const { openModal, setModalImagesPicked, setModalMaxLength } = useGallery();
    const selected = images?.find((image) => image.id === Number(value));

    const open = () => {
        setModalMaxLength(1);
        setModalImagesPicked(selected ? [selected] : []);
        openModal((picked) => onChange(picked[0]?.id ?? null));
    };

    return (
        <FormField label={label} error={error} required={required} className={className}>
            <div className="group panel-grid-paper border-border-soft bg-background-alt/40 relative flex min-h-28 items-center justify-center overflow-hidden border border-dashed transition-colors hover:border-brand-accent dark:border-white/15 dark:bg-white/5 dark:hover:border-brand-secondary">
                {selected ? (
                    <img src={selected.url} alt={selected.alt || selected.name} className="aspect-16/9 w-full object-cover" />
                ) : (
                    <div className="flex flex-col items-center gap-2 p-6 text-center">
                        <ImagePlus className="text-foreground-muted size-6 dark:text-white/35" />
                        <p className="text-foreground-muted text-xs dark:text-white/40">Sin imagen seleccionada</p>
                    </div>
                )}
                <button
                    type="button"
                    onClick={open}
                    className={cn(
                        'absolute inset-0 flex items-center justify-center bg-brand/75 text-[0.625rem] font-bold tracking-[0.12em] text-white uppercase opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100',
                    )}
                >
                    {selected ? 'Cambiar imagen' : 'Seleccionar imagen'}
                </button>
            </div>
        </FormField>
    );
}
