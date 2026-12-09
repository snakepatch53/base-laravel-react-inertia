import { cn } from '@/lib/utils';
import Title from '../title';

export default function Services({ className = '', title }: { className?: string; title?: React.ComponentProps<typeof Title> }) {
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
                {/* <Button as={Link} href={route('web.services')} label="View All Services" className="mx-auto mt-10 w-fit" /> */}
            </div>
        </section>
    );
}
