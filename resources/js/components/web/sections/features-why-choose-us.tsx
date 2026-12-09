import { cn } from '@/lib/utils';
import { CircleCheckIcon } from 'lucide-react';
import Title from '../title';

export default function FeaturesWhyChooseUs({ title, features }: { title: React.ComponentProps<typeof Title>; features: string[] }) {
    return (
        <section className="bg-c4 px-5 py-16 md:py-20 dark:bg-white/5">
            <div className="container mx-auto">
                <div className="grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] xl:items-start">
                    <div className="rounded-xs border border-gray-200 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_70px_rgba(15,23,42,0.12)] dark:border-white/10 dark:bg-white/5">
                        <div className="border-c1/20 bg-c1/10 text-c1 mb-6 inline-flex items-center gap-3 rounded-full border px-4 py-2 text-xs font-bold tracking-[0.28em] uppercase">
                            <span className="bg-c1 size-2 rounded-full" />
                            Why choose us
                        </div>
                        <Title {...title} className={cn('mb-0 text-left uppercase [&_.description]:max-w-xl', title.className)} />
                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            <div className="border-c1/15 bg-c1/5 rounded-xs border p-5">
                                <p className="text-c1 text-xs font-bold tracking-[0.28em] uppercase">Service Areas </p>
                                <p className="mt-2 text-3xl font-black text-gray-900 dark:text-white">{features.length}</p>
                                <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                    Clear reasons to trust the crew, the process, and the result.
                                </p>
                            </div>
                            <div className="bg-c4 rounded-xs border border-gray-200 p-5 dark:border-white/10 dark:bg-white/5">
                                <p className="text-c2 text-xs font-bold tracking-[0.28em] uppercase dark:text-gray-300">Specialists In</p>
                                <p className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
                                    Top-quality services for roofs, gutters, and siding.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="xs:grid-autofill-300 grid gap-4 sm:gap-5">
                        {features.map((item, index) => (
                            <div
                                key={index}
                                className="group hover:border-c1/30 rounded-xs border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-white/10 dark:bg-white/5"
                            >
                                <div className="mb-4 flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="bg-c1/10 text-c1 group-hover:bg-c1 flex size-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:text-white">
                                            <CircleCheckIcon className="size-5" />
                                        </div>
                                        <div>
                                            <p className="text-c2 text-xs font-bold tracking-[0.28em] uppercase dark:text-gray-300">0{index + 1}</p>
                                            <div className="bg-c1 mt-2 h-0.5 w-10 transition-all duration-300 group-hover:w-16" />
                                        </div>
                                    </div>
                                </div>
                                <p className="text-c2 text-lg leading-7 transition-colors duration-300 group-hover:text-gray-900 dark:text-gray-200 dark:group-hover:text-white">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
