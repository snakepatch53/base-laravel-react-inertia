import useGallery from '@/hooks/auth/use-gallery';
import { cn } from '@/lib/utils';
import type { ImageT } from '@/types';
import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownLeftIcon, CheckIcon, CopyIcon, XIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-toastify';
import Button from '../button';
import { Button as Btn } from './';
import Upload from './upload';

export default function ModalImages() {
    const { modalOpen, setModalOpen, modalImagesPicked, setModalImagesPicked, modalSubmit, modalMaxLength } = useGallery();
    const [searchTerm, setSearchTerm] = useState('');
    const { images } = usePage<{ images: ImageT[] }>().props;
    const filteredImages = images?.filter((image) => image.alt.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <AnimatePresence>
            {!!modalOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center"
                >
                    <div
                        className="fixed inset-0 flex items-start justify-end bg-black/50 p-5 backdrop-blur-sm"
                        onClick={() => setModalOpen(false)}
                    />
                    <button
                        className="fixed top-5 right-5 z-3 p-2 opacity-50 transition-opacity duration-300 hover:opacity-100"
                        onClick={() => setModalOpen(false)}
                    >
                        <XIcon className="size-8" />
                    </button>
                    <div className="scroll-style bg-background relative z-2 max-h-dvh w-full max-w-6xl overflow-y-auto rounded-lg px-5 py-0 lg:max-h-[calc(100vh-4rem)]">
                        <div className="container flex h-full flex-col-reverse gap-5 sm:flex-row">
                            <div className="flex flex-1 flex-col gap-5">
                                <div className="bg-background sticky top-0 z-20 flex items-center py-2">
                                    <input
                                        type="text"
                                        placeholder='Search images by name, e.g., "roofing-1"'
                                        className="w-full flex-1 rounded-md border border-gray-300 p-2"
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                                {filteredImages.length === 0 && <p className="opacity-60">No images in the gallery.</p>}
                                <div className="xs:grid-autofill-120 grid gap-5">
                                    {filteredImages.map((image) => (
                                        <div
                                            key={image.id}
                                            className="relative cursor-pointer"
                                            onClick={() => {
                                                if (modalMaxLength === 1) return setModalImagesPicked([image]);
                                                if (
                                                    modalMaxLength !== undefined &&
                                                    modalImagesPicked?.length >= modalMaxLength &&
                                                    !modalImagesPicked?.some((img) => img.id === image.id)
                                                )
                                                    return toast.error(`You can only select up to ${modalMaxLength} images.`);
                                                setModalImagesPicked(
                                                    modalImagesPicked?.some((img) => img.id === image.id)
                                                        ? modalImagesPicked.filter((img) => img.id !== image.id)
                                                        : [...(modalImagesPicked || []), image],
                                                );
                                            }}
                                        >
                                            <div
                                                className={cn(
                                                    'absolute top-2 right-2 z-10 flex size-6 items-center justify-center rounded-md border border-white bg-black/50 text-transparent backdrop-blur-sm',
                                                    { 'text-green-500': (modalImagesPicked || []).some((img) => img.id === image.id) },
                                                )}
                                            >
                                                <CheckIcon className="size-5 translate-x-0.5 -translate-y-1.5 scale-150" />
                                            </div>
                                            <Btn
                                                icon={CopyIcon}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    navigator.clipboard.writeText(image.url);
                                                }}
                                                className="absolute top-2 left-2 z-10 border-gray-600/50 bg-gray-600/30 text-white hover:bg-gray-700"
                                            />
                                            <div className="group overflow-hidden rounded-lg border">
                                                <img
                                                    src={image.url}
                                                    alt={image.alt || 'Image from the gallery'}
                                                    className="aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-105"
                                                />
                                            </div>
                                            <div className="grid">
                                                <span className="truncate">{image.name}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="bg-background sticky bottom-0 z-10 mt-auto py-2">
                                    <Button
                                        onClick={() => modalSubmit(modalImagesPicked || [])}
                                        label="Select Images"
                                        icon={ArrowDownLeftIcon}
                                        className="mr-auto"
                                        iconLeft
                                    />
                                </div>
                            </div>
                            <Upload
                                className="py-2"
                                label={
                                    modalMaxLength !== undefined &&
                                    `Upload images to the gallery. You can select up to ${modalMaxLength} images at a time.`
                                }
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
