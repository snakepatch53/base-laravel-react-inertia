import { cn } from '@/lib/utils';
import { StarIcon } from 'lucide-react';

export default function Stats({ className = '' }) {
    const badges = ['Licensed in CT', 'Fully Insured', '30+ Years Experience', 'Google 5-Star Rated'];

    return (
        <section className={cn('bg-gray-100 px-5 py-12 dark:bg-black/10', className)}>
            <div className="container mx-auto flex flex-wrap items-center justify-center gap-8">
                {badges.map((b, i) => (
                    <div
                        key={i}
                        className="flex items-center gap-2 rounded-full bg-white px-6 py-3 shadow-[0_2px_12px_rgba(0,0,0,0.08)] dark:bg-white/5"
                    >
                        <StarIcon className="text-lugo-gold size-5 fill-current text-[#F0C040]" />
                        <span className="text-sm font-semibold">{b}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
