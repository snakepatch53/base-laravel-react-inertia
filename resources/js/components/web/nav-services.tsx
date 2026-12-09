import Link from '@/components/common/link';
import Button from '@/components/web/button';
import { openImageViewer } from '@/hooks/common/use-image-viewer';
import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import { ChevronDown, Search } from 'lucide-react';
import { useState } from 'react';
import SingleGalleryImage from './single-gallery-image';

export default function NavServices({
    onSearch,
    services,
    service,
    serviceActive,
    ButtonWrapper,
    className = '',
}: {
    onSearch: (value: string) => void;
    services: ServiceT[];
    service?: ServiceT;
    serviceActive: ServiceT;
    ButtonWrapper: ({ service, children }: { service: ServiceT; children: React.ReactNode }) => React.ReactNode;
    className?: string;
}) {
    const [expandedServiceIds, setExpandedServiceIds] = useState<number[]>([]);
    const toggleSubServices = (serviceId: number) =>
        setExpandedServiceIds((prev) => (prev.includes(serviceId) ? prev.filter((id) => id !== serviceId) : [...prev, serviceId]));

    return (
        <div className={cn('', className)}>
            <div className="relative w-full overflow-hidden backdrop-blur-sm">
                <div className="relative z-1">
                    <div className="group/search focus-within:border-c1 focus-within:ring-c1/20 dark:focus-within:border-c1 dark:focus-within:ring-c1/20 mb-4 flex items-center gap-2 rounded-xl border border-gray-200 bg-white p-2 transition-all duration-300 focus-within:ring-3 dark:border-white/10 dark:bg-white/5">
                        <span className="flex size-8 items-center justify-center rounded-full">
                            <Search className="size-4.5" />
                        </span>
                        <input
                            type="text"
                            placeholder="Search service..."
                            onChange={(e) => onSearch(e.target.value)}
                            className="flex-1 bg-transparent pr-2 text-sm text-gray-900 outline-none placeholder:text-gray-400 dark:text-white dark:placeholder:text-gray-400"
                        />
                    </div>
                    <div className="scroll-style grid gap-1.5 overflow-y-auto lg:max-h-[calc(100dvh-32rem)]">
                        {services.map((s) => {
                            const hasSubServices = !!s.sub_services?.length;
                            const isRelatedToActiveService = s.id === serviceActive.id || s.id === serviceActive.parent_service_id;
                            const isSubServicesOpen = isRelatedToActiveService || expandedServiceIds.includes(s.id);
                            return (
                                <div key={s.id} className="grid gap-1">
                                    <div className="flex items-center gap-1">
                                        <div className="flex-1">
                                            <ButtonWrapper service={s}>
                                                <Button
                                                    as="div"
                                                    size="md"
                                                    variant={s.id === serviceActive.id ? 'primary' : 'outline'}
                                                    label={s.name}
                                                    className="h-10 w-full justify-start border px-3.5 text-left text-sm"
                                                />
                                            </ButtonWrapper>
                                        </div>
                                        {hasSubServices && (
                                            <button
                                                type="button"
                                                onClick={() => toggleSubServices(s.id)}
                                                className="text-c1 hover:border-c1/30 grid size-10 shrink-0 place-items-center rounded-full border border-gray-200/80 bg-white transition-all duration-300 hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                                                aria-label={isSubServicesOpen ? `Hide subservices for ${s.name}` : `Show subservices for ${s.name}`}
                                            >
                                                <ChevronDown
                                                    className={cn('size-4 transition-transform duration-300', {
                                                        'rotate-180': isSubServicesOpen,
                                                    })}
                                                />
                                            </button>
                                        )}
                                    </div>

                                    {hasSubServices && isSubServicesOpen && (
                                        <div className="ml-2 grid gap-1 border-l-2 border-gray-200 pl-2.5 dark:border-white/10">
                                            {s.sub_services?.map((subService) => (
                                                <ButtonWrapper key={subService.id} service={subService}>
                                                    <Button
                                                        as="div"
                                                        size="md"
                                                        variant={subService.id === serviceActive.id ? 'primary' : 'outline'}
                                                        label={subService.name}
                                                        className="h-9 w-full justify-start border px-3 text-left text-xs"
                                                    />
                                                </ButtonWrapper>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <Button variant="solid" as={Link} label="See all services" href={route('web.services')} className="mt-5 mb-6 h-10 w-full" />
                    {service?.images && service.images.length > 0 && (
                        <>
                            <span className="mb-3 block text-lg font-black text-gray-900 dark:text-white">Service Gallery</span>
                            <div className="xs:grid-cols-4 grid grid-cols-2 gap-2">
                                {service?.images
                                    ?.slice(0, 4)
                                    ?.map((image) => (
                                        <SingleGalleryImage
                                            key={image.id}
                                            image={image}
                                            className="rounded-md"
                                            onClick={() => openImageViewer(image, service?.images)}
                                        />
                                    ))}
                            </div>

                            <Button variant="solid" as={Link} href={route('web.gallery')} label="View Gallery" className="mt-5 h-10 w-full" />
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
