import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import { motion } from 'framer-motion';
import Link from '../common/link';

export default function SingleServiceView({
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
                <div className="aspect-10/7 w-full overflow-hidden">
                    <img
                        src={service.image?.url}
                        alt={service.name}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>

                <div className="grid gap-2 p-5">
                    <h3 className="font-c2 text-c2 truncate text-lg font-bold uppercase dark:text-gray-300">{service.name}</h3>
                    <p className="text-c1 line-clamp-2">{service.tagline}</p>

                    <div className="text-c2 flex items-center gap-1 transition-all duration-200 dark:text-gray-400">
                        {service.projects} projects done
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
