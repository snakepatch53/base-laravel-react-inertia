import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import Title from '../title';

export default function ServiceCover({ className = '', service }: { className?: string; service: ServiceT }) {
    return (
        <section className={cn('dark:bg-c1/5 px-5 py-16', className)}>
            <div className="container mx-auto flex flex-col gap-10">
                <div className="flex w-full flex-col justify-between md:flex-row">
                    <Title number="01" badge="WHAT WE COVER" className="text-left" />
                    <span className="xs:text-2xl text-left font-bold text-gray-900 uppercase md:text-right md:text-3xl dark:text-gray-200">
                        {service.tagline}
                    </span>
                </div>

                <div className="grid w-full grid-cols-1 border-t border-l border-black lg:grid-cols-2 dark:border-white/15">
                    {service.sub_services.map((sub, index) => (
                        <div key={index} className="hover:bg-c4 flex flex-col gap-5 border p-5 dark:border-white/15 dark:hover:bg-white/5">
                            <span className="text-c1 text-xl font-bold">{(index + 1).toString().padStart(2, '0')}</span>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{sub.title}</h3>
                            <p className="text-gray-700 dark:text-gray-300">{sub.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
