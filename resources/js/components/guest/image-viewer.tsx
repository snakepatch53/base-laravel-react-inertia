import { useImageViewer } from '@/hooks/common/use-image-viewer';
import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { FacebookIcon, FacebookShareButton, TwitterShareButton, WhatsappIcon, WhatsappShareButton, XIcon } from 'react-share';

export default function ImageViewer() {
    const { images, selectedImage, closeImageViewer, handlePrevImage, handleNextImage, handleSelectImage } = useImageViewer();
    const hasMultiple = Boolean(images && images.length > 1);

    useEffect(() => {
        if (!selectedImage) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') closeImageViewer();
            if (event.key === 'ArrowLeft' && hasMultiple) handlePrevImage();
            if (event.key === 'ArrowRight' && hasMultiple) handleNextImage();
        };
        document.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = previous;
            document.removeEventListener('keydown', onKeyDown);
        };
    }, [selectedImage, hasMultiple, closeImageViewer, handlePrevImage, handleNextImage]);

    if (!selectedImage) return null;

    return createPortal(
        <div className="fixed inset-0 z-[120] flex flex-col bg-black/95">
            <div className="flex items-center justify-between gap-4 bg-gradient-to-b from-black/80 to-transparent p-4">
                <p className="truncate text-sm text-white/70">{selectedImage.alt || selectedImage.name}</p>
                <div className="flex shrink-0 items-center gap-2">
                    <FacebookShareButton url={selectedImage.url} title={selectedImage.alt}>
                        <FacebookIcon size={30} round />
                    </FacebookShareButton>
                    <TwitterShareButton url={selectedImage.url} title={selectedImage.alt}>
                        <XIcon size={30} round />
                    </TwitterShareButton>
                    <WhatsappShareButton url={selectedImage.url} title={selectedImage.alt}>
                        <WhatsappIcon size={30} round />
                    </WhatsappShareButton>
                    <button
                        type="button"
                        aria-label="Pantalla completa"
                        onClick={() => {
                            if (!document.fullscreenElement) void document.documentElement.requestFullscreen();
                            else if (document.exitFullscreen) void document.exitFullscreen();
                        }}
                        className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                        <Maximize2 className="size-5" />
                    </button>
                    <button
                        type="button"
                        aria-label="Cerrar visor"
                        onClick={closeImageViewer}
                        className="flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                    >
                        <X className="size-5" />
                    </button>
                </div>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center p-4 sm:p-8">
                <img src={selectedImage.url} alt={selectedImage.alt || selectedImage.name} className="max-h-full max-w-full object-contain" />
                {hasMultiple && (
                    <>
                        <button
                            type="button"
                            aria-label="Imagen anterior"
                            onClick={handlePrevImage}
                            className="absolute top-1/2 left-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                            <ChevronLeft className="size-6" />
                        </button>
                        <button
                            type="button"
                            aria-label="Imagen siguiente"
                            onClick={handleNextImage}
                            className="absolute top-1/2 right-3 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                        >
                            <ChevronRight className="size-6" />
                        </button>
                    </>
                )}
            </div>

            {images && images.length > 1 && (
                <div className="flex justify-center gap-2 overflow-x-auto bg-gradient-to-t from-black/80 to-transparent p-4">
                    {images.map((image) => (
                        <button
                            key={image.id}
                            type="button"
                            onClick={() => handleSelectImage(image)}
                            className={cn(
                                'size-14 shrink-0 overflow-hidden rounded-sm border-2 transition-all',
                                selectedImage.url === image.url ? 'border-brand-accent opacity-100' : 'border-transparent opacity-50 hover:opacity-90',
                            )}
                        >
                            <img src={image.url} alt={image.alt || image.name} className="size-full object-cover" />
                        </button>
                    ))}
                </div>
            )}
        </div>,
        document.body,
    );
}
