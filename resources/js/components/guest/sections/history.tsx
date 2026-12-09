import useSectionsIntersection from '@/hooks/guest/use-sections-intersection';
import { cn } from '@/lib/utils';
import type { MilestoneT } from '@/types';
import { usePage } from '@inertiajs/react';
import Title from '../title';

export default function History({ className = '' }) {
    const { milestones } = usePage<{ milestones: MilestoneT[] }>().props;
    const { isVisible: isMilestoneVisible } = useSectionsIntersection({ classId: 'milestone' });

    return (
        <section className={cn('bg-c1-accent dark:bg-c1/15 overflow-hidden px-4 py-12 sm:px-5 sm:py-20', className)}>
            <div className="relative mx-auto max-w-3xl">
                <Title text="OUR JOURNEY" size="lg" className="mx-auto" />
                <div className="relative mx-auto grid">
                    {milestones.map((it, index) => (
                        <Milestone
                            key={it.id}
                            milestone={it}
                            className={cn('milestone transition-all duration-1000', {
                                'translate-y-4 opacity-0': !isMilestoneVisible[`milestone-${it.id}`],
                            })}
                            id={`milestone-${it.id}`}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}

function Milestone({ milestone, className = '', id = '', index }: { milestone: MilestoneT; className?: string; id?: string; index: number }) {
    const { milestones } = usePage<{ milestones: MilestoneT[] }>().props;

    return (
        <div className={cn('relative flex gap-4 sm:gap-10', className)} id={id}>
            {/* Columna Izquierda: El Año — oculta en móvil, visible desde sm */}
            <div className="hidden min-w-20 justify-end pt-1 sm:flex">
                <span className="text-2xl font-bold text-[#20B2AA]">{milestone.date}</span>
            </div>

            {/* Columna Central: La Línea y el Círculo */}
            <div className="relative flex flex-col items-center">
                {/* Círculo (Timeline Point) */}
                <div className="z-20 size-4 rounded-full bg-[#20B2AA]" />

                {/* Línea Vertical (Solo se muestra si no es el último) */}
                {index !== milestones.length - 1 && <div className="absolute top-4 h-full w-0.5 bg-[#20B2AA]/30" />}
            </div>

            {/* Columna Derecha: Título y Descripción */}
            <article className="flex-1 pb-8 sm:pb-12">
                {/* Año visible solo en móvil, dentro del artículo */}
                <span className="mb-1 block text-sm font-bold text-[#20B2AA] sm:hidden">{milestone.date}</span>
                <h3 className="text-base font-bold text-slate-900 sm:text-xl dark:text-white">{milestone.title}</h3>
                <p className="mt-2 text-sm text-gray-500 sm:text-base dark:text-gray-400">{milestone.description}</p>
            </article>
        </div>
    );
}
