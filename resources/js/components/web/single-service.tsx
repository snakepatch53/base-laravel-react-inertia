import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import { motion } from 'framer-motion';
import { ArrowRightIcon, ChevronRightIcon } from 'lucide-react';
import Link from '../common/link';

export default function SingleService({
    service,
    invert = false,
    className = '',
    index,
}: {
    service: ServiceT;
    invert?: boolean;
    className?: string;
    index: number;
}) {
    return (
        <motion.div
            key={index}
            className={cn('', { '': invert }, className)}
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -50, scale: 0.9 }}
            transition={{
                duration: 0.4,
                ease: 'easeOut',
                scale: { duration: 0.3 },
            }}
        >
            <Link
                href={route('web.service', service.slug)}
                key={index}
                className="group relative flex flex-col overflow-hidden border border-gray-200 bg-white shadow-lg transition-all duration-200 hover:border-black dark:border-white/5 dark:bg-white/5"
            >
                <div className="aspect-10/4 w-full overflow-hidden">
                    <img
                        src={service.image?.url}
                        alt={service.name}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <span className="absolute bottom-63 left-4 w-fit bg-white p-1 text-xs font-bold text-black uppercase">{service.name}</span>
                </div>

                <div className="grid gap-2 p-5">
                    <h3 className="font-c2 text-c2 truncate text-lg font-bold dark:text-gray-300">{service.name}</h3>
                    <p className="text-muted-foreground line-clamp-2">{service.description}</p>
                    <div className="grid grid-cols-2 items-center gap-1 transition-all duration-200">
                        {service.sub_services.slice(0, 4).map((subService, index) => (
                            <span key={index} className="flex p-1">
                                <ChevronRightIcon className="text-c1 size-4" />
                                {subService.title}
                            </span>
                        ))}
                    </div>
                    <div className="flex items-center gap-1 font-semibold transition-all duration-200 group-hover:underline">
                        Explore {service.name}
                        <ArrowRightIcon className="size-3 transition-all duration-200 group-hover:translate-x-1" />
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
