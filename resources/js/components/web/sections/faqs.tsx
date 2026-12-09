import { cn } from '@/lib/utils';
import { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import SingleFaq from '../single-faq';
import Tittle from '../title';

export default function Faqs({ className = '' }: { className?: string }) {
    // 1. Obtenemos los servicios que vienen de la base de datos vía Laravel/Inertia
    const { allServices } = usePage<{ allServices: ServiceT[] }>().props;
    // 2. Aplanamos todas las FAQs de todos los servicios en un solo array
    const [allFaqs] = useState(() => allServices.flatMap((service) => service.faqs.map((faq) => ({ ...faq, service }))));

    return (
        <section className={cn('px-5 py-20', className)}>
            <div className="container mx-auto transition-all duration-1000">
                <Tittle text="Frequently Asked Questions" />

                {/* FAQ Accordion usando los datos de la base de datos */}
                <div className="mx-auto flex max-w-3xl flex-col gap-5">
                    {allFaqs.slice(0, 5).map((faq, index) => (
                        <SingleFaq key={index} faq={faq} />
                    ))}
                </div>
            </div>
        </section>
    );
}
