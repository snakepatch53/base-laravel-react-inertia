import { cn } from '@/lib/utils';
import Title from '../title';

export default function Process({ className = '' }) {
    const steps = [
        {
            n: '01',
            t: 'Free inspection',
            d: 'Drone survey + 21-point roof check, on your schedule. We document everything in a shared photo report.',
            when: 'Day 1 · 45 min',
        },
        {
            n: '02',
            t: 'Honest estimate',
            d: 'Line-item proposal in plain English. No high-pressure sales tactic, no surprise add-ons later.',
            when: 'Day 2 · email',
        },
        {
            n: '03',
            t: 'Insurance support',
            d: 'Storm damage? We work directly with your adjuster — supplements, scope, photos, all of it.',
            when: 'As needed',
        },
        {
            n: '04',
            t: 'Install & warranty',
            d: 'Same crew start to finish. Job-site cleanup daily. Lifetime workmanship + manufacturer warranty.',
            when: '1 – 3 weeks',
        },
    ];

    return (
        <section className={cn('bg-c2 px-5 py-20 md:py-24', className)}>
            <div className="container mx-auto">
                <div className="grid gap-12 xl:grid-cols-2 xl:items-start">
                    <Title
                        number="04"
                        badge="HOW IT WORKS"
                        text="NO PRESSURE.{ NO SUSPRICES.}"
                        description={`The same four steps for every project — whether it's a $400 leak repair or a $40,000 reroof.`}
                        className="max-w-2xl text-left"
                        invert
                        variant="secondary"
                    />

                    <div className="space-y-10 lg:space-y-12">
                        {steps.map((step, index) => (
                            <div key={step.n} className="relative flex gap-5 sm:gap-6">
                                <div className="relative flex w-14 flex-none justify-center sm:w-16">
                                    <div className="bg-c2 relative z-10 flex size-12 items-center justify-center rounded-full border-2 border-cyan-400 text-lg font-bold text-cyan-400 shadow-[0_0_0_8px_rgba(0,0,0,0.08)] sm:size-14 lg:size-16">
                                        {step.n}
                                    </div>

                                    {index < steps.length - 1 && (
                                        <div className="absolute top-12 bottom-0 left-1/2 w-px -translate-x-1/2 bg-cyan-400/35 sm:top-14 lg:top-16" />
                                    )}
                                </div>

                                <div className="min-w-0 flex-1 pt-1 pb-2">
                                    <div className="mb-3 flex flex-col gap-2">
                                        <span className="text-xs font-bold tracking-[0.35em] text-cyan-400 uppercase">{step.when}</span>
                                        <h3 className="text-2xl leading-none font-black text-white uppercase sm:text-3xl">{step.t}</h3>
                                    </div>
                                    <p className="max-w-2xl text-sm leading-7 text-gray-300 sm:text-base">{step.d}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
