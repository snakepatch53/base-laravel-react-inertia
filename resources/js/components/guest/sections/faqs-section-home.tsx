import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';
import Button from '../button';
import Tittle from '../title';
import FaqsOnly from './faqs-only';

export default function FaqsSectionHome({ className = '' }: { className?: string }) {
    return (
        <section className={cn('px-5 py-20', className)}>
            <div className="container mx-auto transition-all duration-1000">
                <Tittle number="09" badge="FREQUENTLY ASKED" text="REAL ANSWERS, {NO SALES TALK}." className="max-w-2xl text-left" />

                {/* FAQ Accordion usando los datos de la base de datos */}
                <FaqsOnly numberOfFaqs={6} />
            </div>
            <div>
                <Button
                    label="VIEW ALL FAQS"
                    variant="outline"
                    icon={ArrowRight}
                    className="mx-auto mt-10 flex w-fit"
                    as="a"
                    href={route('web.faqs')}
                />
            </div>
        </section>
    );
}
