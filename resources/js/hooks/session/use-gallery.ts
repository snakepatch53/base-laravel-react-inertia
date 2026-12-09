import type { FileAreaValueT, ImageT } from '@/types';
import { router } from '@inertiajs/react';
import { useCallback, useEffect, useMemo } from 'react';
import { toast } from 'react-toastify';
import { create } from 'zustand';
import { openConfirmModal } from './use-confirm-modal';

type UseGalleryT = {
    images?: FileAreaValueT[];
    setImages: (images: FileAreaValueT[]) => void;
    errors: Record<string, string>;
    setErrors: (errors: Record<string, string>) => void;

    // modal
    modalOpen: boolean;
    setModalOpen: (open: boolean) => void;
    modalImagesPicked?: ImageT[];
    setModalImagesPicked: (images: ImageT[]) => void;
    modalSubmit: (modalImagesPicked: ImageT[]) => void;
    setModalSubmit: (cb: (modalImagesPicked: ImageT[]) => void) => void;
    modalMaxLength?: number;
    setModalMaxLength: (maxLength: number) => void;
};

const useGalleryStore = create<UseGalleryT>((set) => ({
    images: undefined,
    setImages: (images) => set({ images }),
    errors: {},
    setErrors: (errors) => set({ errors }),

    // modal
    modalOpen: false,
    setModalOpen: (modalOpen) => set({ modalOpen }),
    modalImagesPicked: [],
    setModalImagesPicked: (images) => set({ modalImagesPicked: images }),
    modalSubmit: () => {},
    setModalSubmit: (cb) => set({ modalSubmit: cb }),
    modalMaxLength: undefined,
    setModalMaxLength: (maxLength) => set({ modalMaxLength: maxLength }),
}));

export default function useGallery() {
    const {
        images,
        setImages,
        errors,
        setErrors,
        modalOpen,
        setModalOpen,
        modalImagesPicked,
        setModalImagesPicked,
        modalSubmit,
        setModalSubmit,
        modalMaxLength,
        setModalMaxLength,
    } = useGalleryStore();
    useEffect(() => {
        if (!modalOpen) document.body.style.overflow = '';
        else document.body.style.overflow = 'hidden';
    }, [modalOpen]);
    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            router.post(
                route('auth.images.store'),
                { images },
                {
                    preserveScroll: true,
                    preserveState: true,
                    onSuccess: () => setImages([]),
                    onError: (errors) => setErrors(errors || {}),
                },
            );
        },
        [images, setImages, setErrors],
    );
    const handleDelete = useCallback((id: number) => {
        return new Promise((resolve) =>
            router.delete(route('auth.images.destroy', id), {
                preserveScroll: true,
                onError: (errors) => toast.error(Object.values(errors || {}).join(' ')),
                onFinish: () => resolve(),
            }),
        ) as Promise<void>;
    }, []);
    const formattedErrors = useMemo(() => Object.entries(errors).map(([field, message]) => ({ field, message })), [errors]);
    const firstError = useMemo(() => (formattedErrors.length > 0 ? formattedErrors[0].message : null), [formattedErrors]);
    // modal
    const openModal = (cb: UseGalleryT['modalSubmit'] = () => {}) => {
        setModalOpen(true);
        setModalSubmit((modalImagesPicked: ImageT[]) => {
            cb(modalImagesPicked);
            setModalOpen(false);
        });
    };

    return {
        images: images || [],
        setImages: (value) => {
            setImages(value);
            setErrors({});
        },
        handleSubmit,
        handleDelete: (id: number) => {
            openConfirmModal(
                'Eliminar imagen',
                '¿Seguro que querés eliminar esta imagen? Esta acción no se puede deshacer.',
                () => handleDelete(id),
                () => {},
            );
        },
        error: firstError || '',
        // modal
        modalOpen,
        setModalOpen,
        modalImagesPicked,
        setModalImagesPicked,
        modalSubmit,
        openModal,
        modalMaxLength,
        setModalMaxLength,
    };
}
