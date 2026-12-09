import { openImageViewer } from '@/hooks/common/use-image-viewer';
import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRightIcon } from 'lucide-react';
import Button from '../button';
import SingleGalleryImage from '../single-gallery-image';
import Title from '../title';

export default function Gallery({ className = '' }) {
    const { allServices } = usePage<{ allServices: ServiceT[] }>().props;
    const images = allServices.flatMap((service) => service.images.map((image) => ({ service, ...image })));

    return (
        <section className={cn('bg-c4 px-5 py-20 md:py-24 dark:bg-transparent', className)}>
            <div className="container mx-auto flex flex-col gap-5">
                <div className="relative flex w-full flex-col gap-5 md:flex-row md:items-end md:justify-between">
                    <Title number="03" badge="Recent Works" text="LAST PROJECTS" className="dark:text-c2 max-w-2xl text-left" />
                    <Button
                        as={Link}
                        href={route('web.gallery')}
                        variant="solid"
                        label="See Full Gallery"
                        icon={ArrowRightIcon}
                        className="w-fit self-end uppercase md:self-auto"
                    />
                </div>
                <div className="dense grid grid-flow-row auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-3 md:auto-rows-[320px]">
                    {images.slice(0, 5).map((image, index) => {
                        const positionInPattern = index % 5;

                        return (
                            <SingleGalleryImage
                                key={image.id ?? index}
                                image={image}
                                title={image.service.name}
                                onClick={() => openImageViewer(image, images)}
                                withTexts
                                className={cn(
                                    'relative h-full w-full cursor-pointer overflow-hidden bg-(--ink) object-cover transition-transform duration-250 ease-(--ease)',
                                    {
                                        'col-span-1 row-span-1 sm:col-span-2 sm:row-span-1': positionInPattern === 0,
                                        'sm:col-span-1 sm:row-span-1': positionInPattern !== 0,
                                    },
                                )}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
