import { Button } from '@/components/common/ui/button';
import { EmptyState } from '@/components/common/ui/empty-state';
import { Modal } from '@/components/common/ui/modal';
import useGallery from '@/hooks/session/use-gallery';
import { cn } from '@/lib/utils';
import type { ImageT } from '@/types';
import { usePage } from '@inertiajs/react';
import { Check, Images, Search } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function ModalImages() {
    const { modalOpen, setModalOpen, modalImagesPicked, setModalImagesPicked, modalSubmit, modalMaxLength } = useGallery();
    const { images } = usePage<{ images: ImageT[] }>().props;
    const [search, setSearch] = useState('');

    const filtered = useMemo(
        () => (images ?? []).filter((image) => (image.alt || image.name).toLowerCase().includes(search.toLowerCase())),
        [images, search],
    );

    const selectedIds = new Set((modalImagesPicked ?? []).map((image) => image.id));

    const toggle = (image: ImageT) => {
        const current = modalImagesPicked ?? [];
        if (selectedIds.has(image.id)) {
            setModalImagesPicked(current.filter((item) => item.id !== image.id));
            return;
        }
        if (modalMaxLength === 1) {
            setModalImagesPicked([image]);
            return;
        }
        if (modalMaxLength && current.length >= modalMaxLength) return;
        setModalImagesPicked([...current, image]);
    };

    return (
        <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
            title="Elegir imágenes"
            description={modalMaxLength === 1 ? 'Seleccioná una imagen de la galería.' : 'Seleccioná una o varias imágenes.'}
            size="xl"
            footer={
                <>
                    <Button variant="outline" label="Cancelar" onClick={() => setModalOpen(false)} />
                    <Button label="Usar selección" onClick={() => modalSubmit(modalImagesPicked ?? [])} />
                </>
            }
        >
            <div className="border-border-soft mb-4 flex items-center gap-2 rounded-sm border bg-white px-3 dark:border-white/15 dark:bg-white/5">
                <Search className="text-foreground-muted size-4 dark:text-white/40" />
                <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Buscar imágenes..."
                    className="text-foreground placeholder:text-foreground-muted/60 h-10 w-full bg-transparent text-sm outline-none dark:text-white dark:placeholder:text-white/35"
                />
            </div>

            {filtered.length === 0 ? (
                <EmptyState icon={Images} title="Sin imágenes" description="Subí imágenes desde la galería para usarlas como portada." />
            ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {filtered.map((image) => {
                        const selected = selectedIds.has(image.id);
                        return (
                            <button
                                key={image.id}
                                type="button"
                                onClick={() => toggle(image)}
                                className={cn(
                                    'group relative aspect-4/3 overflow-hidden rounded-sm border-2 bg-background-alt transition-all dark:bg-white/5',
                                    selected ? 'border-brand-accent' : 'border-transparent hover:border-brand-accent/40',
                                )}
                            >
                                <img src={image.url} alt={image.alt || image.name} className="size-full object-cover" />
                                <span
                                    className={cn(
                                        'absolute top-2 right-2 flex size-6 items-center justify-center rounded-sm border border-white/60 bg-brand/70 text-transparent backdrop-blur-sm',
                                        selected && 'bg-brand-accent text-white',
                                    )}
                                >
                                    <Check className="size-4" />
                                </span>
                                <span className="absolute inset-x-0 bottom-0 truncate bg-brand/70 px-2 py-1 text-left text-[0.625rem] text-white/90">
                                    {image.alt || image.name}
                                </span>
                            </button>
                        );
                    })}
                </div>
            )}
        </Modal>
    );
}
