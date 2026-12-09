import ContactForm from '@/components/guest/contact-form';
import Title from '@/components/guest/title';
import { cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ContactMap({ className = '', id = '', isVisible }) {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <section className={cn('px-5 py-24', className)} id={id}>
            <div
                className={cn('container mx-auto flex flex-col gap-20 transition-all duration-1000 md:flex-row md:justify-center', {
                    'translate-y-10 opacity-0': !isVisible,
                })}
            >
                <div className="grid flex-1 gap-5">
                    <Title badge="Get in Touch" text="Drop a Message" className="md:text-left md:[&_.deco-right]:hidden" />
                    <ContactForm />
                </div>
                <div className="aspect-square flex-1 md:aspect-auto">
                    <iframe src={info.map_iframe_src} title={`${info.name} location on map`} className="size-full" />
                </div>
            </div>
        </section>
    );
}
