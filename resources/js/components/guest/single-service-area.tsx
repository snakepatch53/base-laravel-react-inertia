import { cn } from '@/lib/utils';
import { ServiceAreaT } from '@/types';
import { Link } from '@inertiajs/react';
import { MapPinIcon } from 'lucide-react';

export default function SingleServiceArea({ serviceArea, className = '' }: { serviceArea: ServiceAreaT; className?: string }) {
    return (
        <Link
            href={route('web.service-area', serviceArea.slug)}
            className={cn(
                'group flex flex-col overflow-x-hidden rounded-2xl bg-white shadow-md transition-all duration-200 hover:shadow-xl lg:flex-row dark:border-white/10 dark:bg-white/5',
                className,
            )}
        >
            <div className="flex-1">
                <img src={serviceArea.images.thumbnail} alt={serviceArea.title} className="size-full object-cover" />
            </div>
            <div className="grid flex-1 p-5">
                <h3 className="font-c2 text-c2 flex items-center gap-2 text-2xl leading-tight font-bold dark:text-gray-300">
                    <MapPinIcon className="text-c1 size-5 shrink-0" />
                    {serviceArea.title}
                </h3>

                <p className="max-w-4xl text-lg leading-7 text-gray-600 dark:text-white/70">{serviceArea.description}</p>
            </div>
        </Link>
    );
}
