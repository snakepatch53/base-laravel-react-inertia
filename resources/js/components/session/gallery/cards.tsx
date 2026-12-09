import { Button, IconButton } from '@/components/common/ui/button';
import { InputText } from '@/components/common/ui/input-text';
import { useImageViewer } from '@/hooks/common/use-image-viewer';
import useCrud from '@/hooks/session/use-crud';
import { cn } from '@/lib/utils';
import type { ImageT } from '@/types';
import { usePage } from '@inertiajs/react';
import { Check, Pencil, Search, Trash, X } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function Cards() {
    const { images } = usePage<{ images: ImageT[] }>().props;
    const { openImageViewer } = useImageViewer();
    const { data, setField, errors, modeForm, setModeForm, setDeleteMode, handleSubmit } = useCrud<ImageT>('auth.images');
    const [search, setSearch] = useState('');

    const filtered = useMemo(
        () => (images ?? []).filter((image) => (image.alt || image.name).toLowerCase().includes(search.toLowerCase())),
        [images, search],
    );

    return (
        <div className="flex flex-col gap-4">
            <div className="border-border-soft flex items-center gap-2 rounded-sm border bg-white px-3 dark:border-white/15 dark:bg-white/5">
                <Search className="text-foreground-muted size-4 dark:text-white/40" />
                <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar por nombre o texto alternativo..."
                    className="text-foreground placeholder:text-foreground-muted/60 h-10 w-full bg-transparent text-sm outline-none dark:text-white dark:placeholder:text-white/35"
                />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((image) => {
                    const editing = modeForm && data.id === image.id;
                    return (
                        <article key={image.id} className="panel-sheet overflow-hidden">
                            <button
                                type="button"
                                onClick={() => openImageViewer(image, images)}
                                className="group block aspect-4/3 w-full overflow-hidden bg-background-alt dark:bg-white/5"
                            >
                                <img
                                    src={image.url}
                                    alt={image.alt || image.name}
                                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </button>
                            <div className="flex flex-col gap-2 p-3">
                                {editing ? (
                                    <>
                                        <InputText
                                            value={data.alt || ''}
                                            onChange={(event) => setField('alt', event.target.value)}
                                            error={errors.alt}
                                            autoFocus
                                            placeholder="Texto alternativo"
                                        />
                                        <div className="flex justify-end gap-2">
                                            <Button size="sm" variant="outline" icon={X} label="Cancelar" onClick={() => setModeForm(false)} />
                                            <Button size="sm" icon={Check} label="Guardar" onClick={() => handleSubmit()} />
                                        </div>
                                    </>
                                ) : (
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="text-foreground truncate text-sm font-medium dark:text-white/85">{image.alt || image.name}</p>
                                            <p className="panel-value text-foreground-muted truncate text-[0.625rem] dark:text-white/35">{image.name}</p>
                                        </div>
                                        <div className="flex shrink-0 items-center gap-1">
                                            <IconButton label="Editar texto alternativo" icon={Pencil} onClick={() => setModeForm(image)} />
                                            <IconButton label="Eliminar imagen" icon={Trash} variant="danger" onClick={() => setDeleteMode(image)} />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <p className={cn('text-foreground-muted py-10 text-center text-sm dark:text-white/40')}>No hay imágenes para mostrar.</p>
            )}
        </div>
    );
}
