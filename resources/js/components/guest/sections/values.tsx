import { cn } from '@/lib/utils';
import { AwardIcon, CircleCheckIcon, ClockIcon, ShieldIcon } from 'lucide-react';

export default function Values({ className = '' }) {
    const values = [
        { icon: AwardIcon, title: 'Licensed & Insured', desc: 'Fully licensed Connecticut contractors with comprehensive insurance coverage' },
        { icon: CircleCheckIcon, title: 'Quality Guaranteed', desc: 'Premium materials and expert craftsmanship on every project' },
        { icon: ClockIcon, title: 'On-Time Service', desc: 'Reliable scheduling and efficient project completion' },
        { icon: ShieldIcon, title: 'Customer Satisfaction', desc: 'Dedicated to exceeding expectations on every job' },
    ];

    return (
        <section className={cn('bg-slate-50 px-5 py-24 dark:bg-white/5', className)}>
            <div className="container mx-auto grid gap-6 lg:grid-cols-4">
                {values.map((v, i) => (
                    <div key={i} className="flex flex-col items-center rounded-2xl text-center">
                        <div className="bg-c1 mb-4 flex size-20 items-center justify-center rounded-full text-white">
                            <v.icon className="size-8" />
                        </div>
                        <h3 className="font-c2 text-c2 mb-2 text-xl font-bold dark:text-gray-300">{v.title}</h3>
                        <p className="text-muted-foreground text-lg text-balance">{v.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
