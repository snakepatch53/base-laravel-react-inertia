import { cn } from '@/lib/utils';
import type { InfoT, ScheduleT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ArrowRight, CircleIcon, ClockIcon, ShieldIcon, StarIcon } from 'lucide-react';
import Button from '../button';
import Title from '../title';

export default function CtaContact({
    badge = 'FREE . NO-OBLIGATION',
    title = `GET YOUR FREE ESTIMATE. {WE'LL BE THERE IN 24 HOURS}`,
    description = 'On-site inspection · written line-item quote · insurance-claim help included.Talk to a real human in under 30 seconds.',
    className = '',
}: {
    badge?: string;
    title?: string;
    description?: string;
    className?: string;
}) {
    const { info, schedules } = usePage<{ info: InfoT; schedules: ScheduleT[] }>().props;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return (
        <section className={cn('dark:bg-c1/5 bg-c2 relative overflow-hidden px-5 py-30 text-white shadow-lg', className)}>
            <div className={cn('mx-auto flex max-w-4xl flex-col gap-5 text-center text-balance')}>
                <span className="text-c1 border-c1 mx-auto flex w-fit items-center gap-2 rounded-full border p-3 text-center leading-none font-bold">
                    <CircleIcon className="fill-c1" /> {badge}
                </span>

                <Title text={title} description={description} className="mb-0 [&_.text]:my-0 [&_.text]:mb-5 [&_.text]:pb-0" invert />
                <div className="xs:flex-row mt-10 flex flex-col items-center justify-center gap-5">
                    <Button as="a" href={route('web.contact')} size="xl" label="GET FREE ESTIMATE" className="underline" icon={ArrowRight} />
                    <Button size="xl" as="a" href={`tel:${info.phone}`} label={`OR Call ${formattedPhone}`} iconLeft variant="solid" invert />
                </div>

                <div className="mt-10 flex flex-col items-center justify-center gap-10 border-t border-white/20 pt-10 text-center text-sm md:flex-row">
                    <span className="flex items-center gap-2">
                        <ShieldIcon /> Licensed · Bonded · Insured
                    </span>
                    <span className="flex items-center gap-2">
                        <ClockIcon />
                        {schedules.map((schedule, index) => (
                            <span key={index}>
                                {schedule.days}: {schedule.hours}
                            </span>
                        ))}
                    </span>
                    <span className="flex items-center gap-2">
                        <StarIcon /> Google 5★ Verified
                    </span>
                </div>
                <div className="bg-c1 absolute bottom-0 left-1/2 h-125 w-125 -translate-x-1/2 -translate-y-0.5 rounded-full opacity-30 blur-3xl" />
            </div>
        </section>
    );
}
