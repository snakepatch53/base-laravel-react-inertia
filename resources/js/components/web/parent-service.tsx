import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import { LucideIcon } from '../common/lucide-icon';
import SingleService from './single-service';

export default function ParentService({
    service,
    invert,
    className = '',
    id = '',
    isVisible,
}: {
    service: ServiceT;
    invert: boolean;
    className?: string;
    id?: string;
    isVisible: boolean;
}) {
    if (!service.sub_services || service.sub_services.length === 0) return;

    return (
        <div
            className={cn(
                'flex flex-col gap-5 transition-all duration-1000',
                {
                    'bg-c2 rounded-3xl p-8': invert,
                    'translate-y-10 opacity-0': !isVisible,
                },
                className,
            )}
            id={id}
        >
            <div className="flex items-center gap-2">
                <span className="from-c1 to-c1-accent text-c2 flex size-10 items-center justify-center rounded-lg bg-linear-to-br">
                    <LucideIcon icon={service.icon} className="size-5" />
                </span>
                <span
                    className={cn('text-c2 font-serif text-lg font-bold dark:text-white', {
                        'text-white': invert,
                    })}
                >
                    {service.name}
                </span>
            </div>
            <div className="xs:grid-autofit-250 grid gap-5">
                {service.sub_services.map((subService) => (
                    <SingleService key={subService.id} service={subService} invert={invert} />
                ))}
            </div>
        </div>
    );
}
