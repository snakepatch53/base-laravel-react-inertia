import { cn } from '@/lib/utils';
// lucide-react icons removed — not used in this component
import Title from '../title';

export default function WhyChooseUs({ className = '' }) {
    // const { info } = usePage<{ info: InfoT }>().props;
    const reasons = [
        {
            stat: '★ 5',
            label: 'Owner-led crew',
            desc: "Every crew lead has worked alongside the owner. If the job isn't right, we come back — no questions, no excuses.",
        },
        {
            stat: '973',
            label: 'Projects completed',
            desc: '201 roofs, 304 siding jobs, 256 windows, 144 rubber roofs, 68 gutter systems — and counting.',
        },
        {
            stat: '4',
            label: 'Counties served',
            desc: 'Allegheny, Westmoreland, Fayette and Washington. If you can drive to Pittsburgh in an hour, we cover you.',
        },
        {
            stat: '24h',
            label: 'Emergency response',
            desc: 'Same-day tarping and damage assessment when storms hit. We get there before the leak reaches your drywall.',
        },
    ];

    return (
        <section className={cn('dark:bg-c1/15 px-5 py-20 md:py-24', className)}>
            <div className="container mx-auto flex flex-col gap-x-10 gap-y-10 sm:gap-y-20 xl:flex-row">
                <div className="flex-3">
                    <Title number="05" size="lg" badge="WHY US" text={`THE FINE PRINT. {SPELLED OUT.}`} className="max-w-2xl text-left" />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
                        {reasons.map((item, index) => (
                            <div key={index} className="dark:bg-c1/5 border border-gray-100 bg-white p-8 text-left shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div>
                                        <div className="text-4xl font-black text-cyan-400 md:text-6xl">{item.stat}</div>
                                        <h3 className="text-c2 text-lg font-bold uppercase">{item.label}</h3>
                                        <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
