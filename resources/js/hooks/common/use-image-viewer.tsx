import { ImageT } from '@/types';
import { useCallback } from 'react';
import { flushSync } from 'react-dom';
import { create } from 'zustand';

type ImageViewerStateT = {
    images: ImageT[] | null;
    setImages: (images: ImageT[]) => void;
    selectedImage: ImageT | null;
    setSelectedImage: (img: ImageT | null) => void;
};

const useImageViewerStore = create<ImageViewerStateT>((set) => ({
    images: null,
    setImages: (images) => set({ images }),
    selectedImage: null,
    setSelectedImage: (img) => set({ selectedImage: img }),
}));

export function useImageViewer() {
    const { images, setImages, selectedImage, setSelectedImage } = useImageViewerStore();
    const openImageViewer = (image: ImageT, images?: ImageT[]) => {
        setSelectedImage(image);
        if (images) setImages(images);
    };
    const closeImageViewer = () => {
        const close = () => {
            setSelectedImage(null);
            setImages(null);
        };
        if ('startViewTransition' in document) return document.startViewTransition(() => flushSync(close));
        close();
    };
    const handlePrevImage = useCallback(() => {
        if (!selectedImage) return null;
        const idx = images.findIndex((img) => img.url === selectedImage.url);
        setSelectedImage(images[(idx - 1 + images.length) % images.length]);
    }, [selectedImage, images, setSelectedImage]);
    const handleNextImage = useCallback(() => {
        if (!selectedImage) return null;
        const idx = images.findIndex((img) => img.url === selectedImage.url);
        setSelectedImage(images[(idx + 1) % images.length]);
    }, [selectedImage, images, setSelectedImage]);
    const handleSelectImage = (image: ImageT) => setSelectedImage(image);

    return { images, selectedImage, openImageViewer, closeImageViewer, handlePrevImage, handleNextImage, handleSelectImage };
}

export function openImageViewer(image: ImageT, images?: ImageT[]) {
    const { setSelectedImage, setImages } = useImageViewerStore.getState();
    setSelectedImage(image);
    if (images) setImages(images);
}
