import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';

import Map from '@/components/guest/sections/map';
import type { InfoT, ServiceAreaT } from '@/types';
import { CircleIcon } from 'lucide-react';
import Title from '../title';

export default function ServiceAreas({ className = '' }: { title?: React.ComponentProps<typeof Title>; className?: string }) {
    const { serviceAreas } = usePage<{ info: InfoT; serviceAreas: ServiceAreaT[] }>().props;
    // const [numeroEstados, setnumeroEstados] = useState(0);

    return (
        <section className={cn('dark:bg-c1/5 bg-c4 px-5 py-20', className)}>
            <div className="container mx-auto">
                <div className="mb-10 grid gap-10 md:grid-cols-2 md:items-start lg:items-stretch">
                    <div className="flex min-w-0 flex-col items-stretch gap-5 md:gap-10 lg:pr-5">
                        <Title
                            number="06"
                            badge="WHERE WE WORK"
                            text={`${serviceAreas.length} CITIES.{ WESTERN PA.}`}
                            description="Pittsburgh and surrounding Allegheny, Westmoreland, Fayette and Washington counties. Not on the list? Call us anyway — we still travel for storm-emergency work and large projects."
                            className="max-w-xl text-left"
                        />
                        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                            {serviceAreas.map((serviceArea, index) => (
                                <div
                                    key={index}
                                    // href={route('web.service-area', serviceArea.slug)}
                                    className="grid h-full content-start gap-2 border-t p-4 transition-all duration-300 dark:border-white/5 dark:bg-white/5"
                                >
                                    <div className="flex items-center gap-2">
                                        <CircleIcon className="fill-c1 text-c1 h-3 w-3 items-center justify-center" />
                                        <span className="font-c2 text-c2 text-left font-semibold dark:text-gray-300">{serviceArea.title}</span>
                                    </div>
                                    {serviceArea.features_list.map((feature, index) => (
                                        <span key={index} className="text-sm text-gray-600 dark:text-gray-400">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                    <Map
                        className="relative mx-auto aspect-4/3 w-full max-w-160 overflow-hidden rounded-[2px] border border-[#050b14] bg-[#050b14] md:aspect-[1/1.02] md:max-w-none lg:h-full"
                        aria-hidden="true"
                    />
                    {/* <MapPin /> */}
                </div>
            </div>
        </section>
    );
}
