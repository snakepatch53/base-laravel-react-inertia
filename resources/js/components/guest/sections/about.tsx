import { cn, statics } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';
import Title from '../title';

export default function About({ className = '' }) {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <section className={cn('px-5 py-20', className)}>
            <div className="container mx-auto flex flex-col-reverse items-center gap-x-20 gap-y-8 md:flex-row">
                <div className="relative flex h-fit flex-4 flex-col gap-3 overflow-hidden rounded-xl bg-transparent p-8">
                    <img
                        src={statics('nosotros.webp')}
                        alt="TOP ROOFING SOLUTIONS IN PITTSBURGH"
                        className="aspect-square w-full rounded-xl object-cover sm:aspect-16/20"
                    />
                </div>
                <div className="flex flex-5 flex-col gap-5">
                    <Title
                        number="01"
                        badge="OUR MISSION"
                        size="lg"
                        text="DURABLE ROOFING THAT {STANDS THE TEST OF TIME}"
                        className="mb-0 text-left [&_.text]:my-0 [&_.text]:pb-0"
                    />
                    <div className="flex flex-col gap-3">
                        {[
                            `At ${info.name}, our mission is simple — save you time and money by providing durable roofing solutions that last. Our crew leads have worked every type of Pittsburgh roof — through every kind of Pennsylvania weather — and that experience can't be faked.`,
                            `We have grown into one of Western PA's most-recommended exterior contractors — 973+ completed projects across four counties, a 5-star Google rating, and a roster of repeat customers we know by name.`,
                            `Everything we install comes with a labour and material warranty. We are licensed, bonded and insured. And we still pick up the phone.`,
                        ].map((paragraph, index) => (
                            <p key={index} className="hyphens-auto text-gray-900 dark:text-gray-300">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
