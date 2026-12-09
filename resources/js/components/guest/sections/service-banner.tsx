import { cn } from '@/lib/utils';
import type { InfoT, ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import Title from '../title';

export default function ServiceBanner({ service, className = '' }: { service: ServiceT; className?: string }) {
    const { info } = usePage<{ info: InfoT }>().props;
    const foundedYear = parseInt(info.founded);
    const currentYear = new Date().getFullYear();
    const experienceYears = currentYear - foundedYear;
    const features = [
        { title: service.projects, description: 'Projects Done' },
        { title: '24h', description: 'Free Estimate turnaround' },
        { title: experienceYears, description: 'Years in business' },
        { title: '4', description: 'PA countries served' },
    ];

    return (
        <section className={cn('bg-c2 px-5 py-16', className)}>
            <div className="container mx-auto flex flex-col gap-10 lg:flex-row lg:items-center">
                <div className="max-w-3xl flex-1 shrink-0">
                    <Title number="02" badge="WHY HIRE US" text={service.cta.title} className="text-left uppercase" invert variant="secondary" />
                    <span className="text-c1 text-7xl font-bold uppercase">{service.cta.body}</span>
                </div>
                <div className="grid grid-cols-2 border border-gray-700">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-start border border-gray-700 p-5 text-center">
                            <span className="text-c1 text-5xl font-bold">{feature.title}</span>
                            <span className="text-lg text-gray-300">{feature.description}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
