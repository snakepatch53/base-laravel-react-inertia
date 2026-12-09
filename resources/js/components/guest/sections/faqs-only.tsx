import { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';
import { useState } from 'react';
import SingleFaq from '../single-faq';

export default function FaqsOnly({ numberOfFaqs }: { numberOfFaqs: number }) {
    const { allServices } = usePage<{ allServices: ServiceT[] }>().props;
    // 2. Aplanamos todas las FAQs de todos los servicios en un solo array
    const [allFaqs] = useState(() => allServices.flatMap((service) => service.faqs.map((faq) => ({ ...faq, service }))));
    if (numberOfFaqs < 1) {
        numberOfFaqs = allFaqs.length;
    }
    return (
        <div className="mx-auto flex max-w-3xl flex-col gap-5 border-t border-black">
            {allFaqs.slice(0, numberOfFaqs).map((faq, index) => (
                <SingleFaq key={index} faq={faq} num={index + 1} />
            ))}
        </div>
    );
}
