import { cn } from '@/lib/utils';
import type { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import SingleService from '../single-service';
import Title from '../title';

export default function Services({ className = '', title }: { className?: string; title?: React.ComponentProps<typeof Title> }) {
    const { parentServices } = usePage<{ parentServices: ServiceT[] }>().props;

    return (
        <section className={cn('dark:bg-c1/5 px-5 py-20 md:py-24', className)}>
            <div className="items-left justify-left container mx-auto">
                <Title
                    number="02"
                    badge="What We Do"
                    text="SIX TRADES. {ONE PITTSBURGH CREW.}"
                    description="From the eaves to the foundation line — we handle every part of your home's exterior. One project manager, one contract, one warranty."
                    className={cn('max-w-2xl text-left', title?.className || '')}
                />
                <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {parentServices.slice(0, 6).map((service, index) => (
                        <SingleService key={index} service={service} index={index} />
                    ))}
                </div>
                {/* <Button as={Link} href={route('web.services')} label="View All Services" className="mx-auto mt-10 w-fit" /> */}
            </div>
        </section>
    );
}
