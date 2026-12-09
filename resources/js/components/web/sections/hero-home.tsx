import { cn } from '@/lib/utils';
import type { InfoT, SlideT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRightIcon, PhoneIcon } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import Button from '../button';
import Title from '../title';
import AssideHome from './asside-home';

const useSlider = function () {
    const { slides } = usePage<{ slides: SlideT[] }>().props;
    const [current, setCurrent] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);

    const goTo = useCallback(
        (index: number) => {
            if (isTransitioning) return;
            setIsTransitioning(true);
            setCurrent(index);
            setTimeout(() => setIsTransitioning(false), 800);
        },
        [isTransitioning],
    );

    const next = useCallback(() => {
        goTo((current + 1) % slides.length);
    }, [current, goTo, slides.length]);

    const prev = useCallback(() => {
        goTo((current - 1 + slides.length) % slides.length);
    }, [current, goTo, slides.length]);

    useEffect(() => {
        const timer = setInterval(next, 6000);
        return () => clearInterval(timer);
    }, [next]);

    const slide = slides[current];

    return { slides, slide, current, goTo, next, prev };
};

export default function HomeHero() {
    const { slides, slide, current } = useSlider();
    const { info } = usePage<{ info: InfoT }>().props;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');

    return (
        <section className="relative flex min-h-[calc(100dvh-6rem)] items-center overflow-hidden px-5 py-20 xl:px-26">
            {/* Background Images */}
            {slides.map((s, i) => (
                <div
                    key={i}
                    className={cn('absolute inset-0 transition-opacity duration-1000', {
                        'opacity-100': i === current,
                        'opacity-0': i !== current,
                    })}
                >
                    <img src={s.image.url} alt={s.title} className="pointer-events-none size-full scale-105 object-cover" />
                </div>
            ))}
            <div className="pointer-events-none absolute inset-0 bg-black/70" />
            {/* Content */}
            <div className="container mx-auto grid w-full grid-cols-1 items-center gap-5 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-center">
                <div className="relative z-10 flex max-w-3xl min-w-0 flex-col gap-5">
                    <Title
                        key={`title-${current}`}
                        size="xl"
                        number=""
                        badge={slide.badge}
                        text="PITTSBURGH'S {ROOFING EXPERTS.}"
                        description={slide.description}
                        className="sm:text-left [&_.text]:mb-8"
                        invert
                        variant="secondary"
                    />
                    <div
                        key={`cta-${current}`}
                        className="animate-fade-in-up xs:flex-row flex flex-col justify-center gap-4 delay-300 sm:justify-start"
                    >
                        <Button size="xl" as={Link} href={slide.cta_link} label={slide.cta} icon={ArrowRightIcon} className="underline" />
                        <Button
                            variant="outline"
                            size="xl"
                            as="a"
                            href={`tel:${info.phone.replace(/[^0-9]/g, '')}`}
                            label={` ${formattedPhone}`}
                            icon={PhoneIcon}
                            iconLeft
                            invert
                            className="underline backdrop-blur-sm! dark:bg-white dark:text-black dark:hover:bg-white/80"
                        />
                    </div>
                </div>
                {/* <div className="w-full xl:w-auto xl:justify-self-end">
                    <AssideHome />
                </div> */}
                {/* Navigation Arrows */}
                {/* {['prev', 'next'].map((dir) => (
                    <button
                        key={dir}
                        onClick={dir === 'prev' ? prev : next}
                        className={cn(
                            'absolute hidden size-16 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-all duration-200 hover:opacity-75 lg:flex',
                            { 'left-5': dir === 'prev', 'right-5': dir === 'next' },
                        )}
                    >
                        <LucideIcon icon={dir === 'prev' ? ChevronLeft : ChevronRight} className="size-6" />
                    </button>
                ))} */}
            </div>
            {/* Dots */}
            {/* <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-3">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => goTo(i)}
                        className={cn('h-5 w-10 rounded-sm backdrop-blur-sm transition-all duration-500', {
                            'bg-white': i === current,
                            'bg-white/10 hover:bg-white/60': i !== current,
                        })}
                    />
                ))}
            </div> */}
        </section>
    );
}
