import Button from '@/components/web/button';
import CtaContact from '@/components/web/sections/cta-contact';
import SingleGalleryImage from '@/components/web/single-gallery-image';
import Title from '@/components/web/title';
import { useImageViewer } from '@/hooks/common/use-image-viewer';
import { DefaultLayout } from '@/layouts/web';
import { cn, statics } from '@/lib/utils';
import type { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ArrowRight, Images } from 'lucide-react';
import { useState } from 'react';

type ServiceNormalizedT = Omit<ServiceT, 'images'> & {
    images: (ServiceT['images'][0] & { service: ServiceT })[];
};
export default function GalleryPage() {
    const { allServices } = usePage<{ allServices: ServiceT[] }>().props;

    const projects = allServices.map((s) => s.projects).reduce((a, b) => a + b, 0);
    return (
        <DefaultLayout
            title="Gallery"
            breadcrumbs={{
                title: `${projects}+ PROJECTS`,
                subTitle: 'A snapshot of recent work across Pittsburgh and the four counties we serve. Filter by trade to see specific examples.',
                badge: 'PROJECT GALLERY',
                bgImage: statics('serviceareas.webp'),
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'GALLERY', href: route('web.gallery') },
                ],
            }}
        >
            <ImagesSection projects={projects} />

            <CtaContact />
        </DefaultLayout>
    );
}

function ImagesSection({ className = '', projects }: { className?: string; projects: number }) {
    const MAX = 9;
    const viewAll = false;
    const { openImageViewer } = useImageViewer();
    const { allServices } = usePage<{ allServices: ServiceT[] }>().props;
    const [normalizeImages] = useState<ServiceNormalizedT[]>(() => {
        const withServiceImages = allServices
            .map((s) => {
                const parent_service = allServices.find((service) => service.id === s.parent_service_id);
                return { ...s, parent_service, images: s.images.map((i) => ({ service: s, ...i })) };
            })
            .filter((s) => s.images.length > 0);
        const allImages = withServiceImages.flatMap((s) => s.images);
        for (let i = allImages.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allImages[i], allImages[j]] = [allImages[j], allImages[i]];
        }
        const allService = {
            id: 'all',
            name: `All`,
            icon: Images,
            images: allImages,
        } as unknown as ServiceNormalizedT;
        return [allService, ...withServiceImages];
    });
    const [serviceIdActive, setServiceIdActive] = useState<number>(normalizeImages[0].id);
    const serviceActive: ServiceNormalizedT | undefined = normalizeImages.find((service) => service.id === serviceIdActive);
    return (
        <section className={cn('dark:bg-c1/15 px-5 py-20', className)}>
            <div className="container mx-auto">
                <div className="dark:bg-c3 sticky top-24 z-10 mt-10 bg-white">
                    <div className="dark:bg-c1/15 px-5 py-3">
                        <div className="no-scrollbar container mx-auto flex overflow-x-auto">
                            <div className="flex min-w-full shrink-0 justify-start gap-3">
                                {normalizeImages.map((service, index) => (
                                    <Button
                                        key={service.id}
                                        label={service.name}
                                        size="md"
                                        variant="outline"
                                        className={cn('[&_.label]:font-c2 hover:bg-c1/20 text-c2 shrink-0 border-2 px-3 py-2 dark:text-gray-300', {
                                            'hover:bg-c1 bg-c2 text-white': serviceIdActive === service.id,
                                        })}
                                        onClick={() => setServiceIdActive(service.id)}
                                    >
                                        <span className="font-c2 bg-c1/20 text-c1 p-1">{index === 0 ? projects : service.projects}</span>
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <div className="overflow-hidden px-5 pt-5 pb-16">
                    <div className="dense grid grid-flow-row auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-3 md:auto-rows-[320px]">
                        {serviceActive?.images.slice(0, viewAll ? undefined : MAX).map((image, index) => {
                            const positionInPattern = index % 5;

                            return (
                                <SingleGalleryImage
                                    key={image.id ?? index}
                                    image={image}
                                    title={image.service.name}
                                    onClick={() => openImageViewer(image, serviceActive.images)}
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
                    {/* <Button label={viewAll ? 'View Less' : 'View All'} onClick={() => setViewAll(!viewAll)} className="mx-auto mt-10 w-fit" /> */}
                </div>
                <div className="border-c1 bg-c4 relative flex w-full flex-col items-start justify-between gap-6 border-l-4 px-5 py-10 md:flex-row md:items-center md:px-8 md:py-12 dark:border-white/15 dark:bg-white/5">
                    <Title badge="WANT YOURS ADDED NEXT?" text="GET A FREE ESTIMATE" className="max-w-xl text-left" size="lg" />
                    <Button
                        label="START YOUR PROJECT"
                        icon={ArrowRight}
                        onClick={() => (window.location.href = route('web.contact'))}
                        size="xl"
                        className="bg-c1 hover:bg-c1/90 shrink-0 rounded-none px-8 py-5 text-black shadow-none transition-colors hover:text-black [&_.label]:underline"
                    />
                </div>
            </div>
        </section>
    );
}
