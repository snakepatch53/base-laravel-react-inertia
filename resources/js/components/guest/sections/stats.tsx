import useSectionsIntersection from '@/hooks/guest/use-sections-intersection';
import { cn } from '@/lib/utils';
// import { ClockIcon, MedalIcon, TrendingUpIcon, UsersIcon } from '@babel/generator/icons-react';
import { useEffect, useState } from 'react';

export default function Stats({ className = '' }) {
    const { stats: isVisible } = useSectionsIntersection({ classId: 'section' })['isVisible'];

    return (
        <section className={cn('section px-5', className)} id="stats">
            <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <SingleValue label="Years Experience" value={2} sufix="+" isVisible={isVisible} />
                <SingleValue label="Projects Completed" value={500} sufix="+" isVisible={isVisible} />
                <SingleValue label="Satisfaction Rate" value={98} sufix="%" isVisible={isVisible} />
                <SingleValue label="Emergency Service" value={24} sufix="/7" isVisible={isVisible} />
            </div>
        </section>
    );
}

function SingleValue({
    label,
    value,
    sufix = '',
    isVisible,
    description,
    className = '',
}: {
    label: string;
    value: number;
    sufix?: string;
    isVisible: boolean;
    description?: string;
    className?: string;
}) {
    const [animatedValue, setAnimatedValue] = useState(0);

    useEffect(() => {
        if (!isVisible) return setAnimatedValue(0);
        let startTime: number | null = null;
        const duration = 3000;
        const animate = (currentTime: number) => {
            if (startTime === null) startTime = currentTime;
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(easeOutQuart * value);
            setAnimatedValue(currentValue);
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [isVisible, value]);

    return (
        <div
            className={cn(
                'xs:mx-auto grid w-full content-center p-5 text-center backdrop-blur-sm transition-all duration-300 hover:border-yellow-500/50 hover:bg-white/5',
                className,
            )}
        >
            <span className="text-c1 mb-2 text-4xl font-semibold">{animatedValue + sufix}</span>
            <span className="text-muted-foreground mb-3 text-sm font-semibold tracking-wider uppercase">{label}</span>
            <span className="text-xs leading-5">{description}</span>
        </div>
    );
}
