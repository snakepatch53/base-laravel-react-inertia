import { Dialog, DialogContent } from '@/components/ui/dialog';
import { useImageViewer } from '@/hooks/common/use-image-viewer';
import { cn } from '@/lib/utils';
import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog';
import { ChevronLeft, ChevronRight, Images, Maximize2, X } from 'lucide-react';
import { FacebookIcon, FacebookShareButton, TwitterShareButton, WhatsappIcon, WhatsappShareButton, XIcon } from 'react-share';
import { LucideIcon } from '../common/lucide-icon';

export default function ImageViewer() {
    const { images, selectedImage, closeImageViewer, handlePrevImage, handleNextImage, handleSelectImage } = useImageViewer();
    if (!selectedImage) return null;

    return (
        <Dialog open={!!selectedImage} onOpenChange={(open) => !open && closeImageViewer()}>
            <DialogContent className="!h-[90vh] !w-[95vw] !max-w-6xl overflow-hidden border-gray-800 bg-black/95 p-0">
                <DialogDescription className="hidden">Image Viewer Dialog</DialogDescription>
                <DialogTitle className="hidden">Image Viewer</DialogTitle>
                <div className="relative flex h-full w-full flex-col">
                    <div className="absolute top-0 right-0 left-0 z-50 flex flex-col-reverse items-center justify-between gap-5 bg-gradient-to-b from-black/80 to-transparent p-4 sm:flex-row">
                        <div className="flex items-center space-x-2 text-sm text-white">
                            <LucideIcon icon={Images} className="size-4" />
                            <span>{selectedImage.alt}</span>
                        </div>
                        <div className="flex space-x-2">
                            <FacebookShareButton url={selectedImage.url} title={selectedImage.alt}>
                                <FacebookIcon size={32} round />
                            </FacebookShareButton>
                            <TwitterShareButton url={selectedImage.url} title={selectedImage.alt}>
                                <XIcon size={32} round />
                            </TwitterShareButton>
                            <WhatsappShareButton url={selectedImage.url} title={selectedImage.alt}>
                                <WhatsappIcon size={32} round />
                            </WhatsappShareButton>
                            <button
                                onClick={() => {
                                    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
                                    else if (document.exitFullscreen) document.exitFullscreen();
                                }}
                                className="flex size-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-200 hover:bg-black/70"
                            >
                                <Maximize2 className="size-5" />
                            </button>
                            <button
                                onClick={closeImageViewer}
                                className="flex size-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-200 hover:bg-black/70"
                            >
                                <X className="size-5" />
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-1 items-center justify-center p-8">
                        <div className="relative h-full w-full">
                            <img
                                src={selectedImage.url}
                                alt={`Project image ${selectedImage.id}`}
                                className="absolute inset-0 h-full w-full object-contain"
                            />
                        </div>
                    </div>
                    <button
                        onClick={handlePrevImage}
                        className="absolute top-1/2 left-4 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-200 hover:bg-black/70"
                    >
                        <ChevronLeft className="size-6" />
                    </button>
                    <button
                        onClick={handleNextImage}
                        className="absolute top-1/2 right-4 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors duration-200 hover:bg-black/70"
                    >
                        <ChevronRight className="size-6" />
                    </button>
                    <div className="absolute right-0 bottom-0 left-0 z-50 bg-gradient-to-t from-black/80 to-transparent p-4">
                        <div className="flex justify-center">
                            <div className="scrollbar-hide scroll-style flex max-w-full space-x-2 overflow-x-auto px-4 py-2">
                                {images?.map((img, idx) => (
                                    <div
                                        key={`thumb-${img.id}-${idx}`}
                                        className={cn('size-16 flex-shrink-0 cursor-pointer overflow-hidden rounded-md border-2 transition-all', {
                                            'border-brand scale-110': selectedImage.url === img.url,
                                            'border-transparent opacity-60 hover:opacity-100': img.url !== selectedImage.url,
                                        })}
                                        onClick={() => handleSelectImage(img)}
                                    >
                                        <div className="relative h-full w-full">
                                            <img src={img.url} alt={img.alt} className="h-full w-full object-cover" sizes="64px" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
