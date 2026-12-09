import { cn } from '@/lib/utils';
import type { InfoT, ProjectT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useCallback, useRef, useState } from 'react';
import Title from '../title';

export default function Projects({ className = '' }) {
    const { projects } = usePage<{ info: InfoT; projects: ProjectT[] }>().props;

    return (
        <section className={cn('dark:bg-c1/5 bg-slate-50 px-5 py-16 md:py-20', className)}>
            <div className="container mx-auto">
                <Title size="lg" text="Our Projects" description="Explore our completed projects and expertise" />
                <div className="grid-autofill-300 relative grid gap-10">
                    {projects.map((project, index) => (
                        <BeforeAfterSlider
                            key={index}
                            before={project.image_before.url}
                            after={project.image_after.url}
                            title={project.name}
                            description={project.description}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function BeforeAfterSlider({
    before,
    after,
    beforeLabel = 'BEFORE',
    afterLabel = 'AFTER',
    title,
    description,
    className = '',
}: {
    before: string;
    after: string;
    beforeLabel?: string;
    afterLabel?: string;
    title: string;
    description: string;
    className?: string;
}) {
    const [position, setPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);
    const isDragging = useRef(false);

    const updatePosition = useCallback((clientX: number) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const pct = Math.max(5, Math.min(95, (x / rect.width) * 100));
        setPosition(pct);
    }, []);

    const handleMouseDown = useCallback(() => {
        isDragging.current = true;
    }, []);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!isDragging.current) return;
            updatePosition(e.clientX);
        },
        [updatePosition],
    );

    const handleMouseUp = useCallback(() => {
        isDragging.current = false;
    }, []);

    const handleTouchMove = useCallback(
        (e: React.TouchEvent) => {
            updatePosition(e.touches[0].clientX);
        },
        [updatePosition],
    );

    return (
        <div className={cn('before-after-slider flex flex-col gap-3 rounded-lg bg-white p-5 shadow-xl dark:bg-white/5', className)}>
            <div
                ref={containerRef}
                className="before-after-slider-wrap-img relative aspect-16/10 cursor-col-resize overflow-hidden rounded-lg select-none"
                // style={{ aspectRatio: '16/10' }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchMove={handleTouchMove}
                onTouchStart={(e) => updatePosition(e.touches[0].clientX)}
            >
                {/* After image (full background) */}
                <img src={after} alt={`${title} - After`} className="absolute inset-0 size-full object-cover" />
                {/* Before image (clipped) */}
                <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
                    <img
                        src={before}
                        alt={`${title} - Before`}
                        className="absolute inset-0 size-full object-cover"
                        style={{ width: `${containerRef.current?.offsetWidth || 1000}px`, maxWidth: 'none' }}
                    />
                </div>

                {/* Divider line */}
                <div
                    className="dark:bg-c3 absolute top-0 bottom-0 z-10 w-0.5 bg-white shadow-lg"
                    style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
                >
                    {/* Handle */}
                    <div className="dark:bg-c3 absolute top-1/2 left-1/2 z-20 flex size-10 -translate-1/2 items-center justify-center rounded-full bg-white shadow-lg">
                        {[ChevronLeftIcon, ChevronRightIcon].map((Icon, idx) => (
                            <Icon key={idx} size={18} className="text-c1" />
                        ))}
                    </div>
                </div>
                {/* Labels */}
                {[beforeLabel, afterLabel].map((label, idx) => (
                    <span
                        key={idx}
                        className={cn(
                            'absolute top-3 z-10 rounded-md px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs sm:rounded-xl sm:px-6 sm:py-4',
                            {
                                'bg-c2 left-3': idx === 0,
                                'bg-c1/80 right-3': idx === 1,
                            },
                        )}
                    >
                        {label}
                    </span>
                ))}
            </div>
            <p className="font-c2 text-c2 text-lg font-semibold dark:text-gray-300">{title}</p>
            <p className="text-muted-foreground line-clamp-2 text-sm">{description}</p>
        </div>
    );
}
