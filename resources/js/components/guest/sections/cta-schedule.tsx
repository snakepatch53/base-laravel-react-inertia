import Title from '@/components/guest/title';
import { cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ArrowRightIcon, CalendarIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react';
import Button from '../button';

export default function CtaSchedule({ className = '', id = '', isVisible }: { className?: string; id?: string; isVisible: boolean }) {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <section className={cn('bg-c2 border-c1 border-t-4 border-b-4 px-5 py-20 dark:border-white/5', className)} id={id}>
            <div className={cn('flex flex-col items-center', { 'translate-y-10 opacity-0': !isVisible })}>
                <span className="bg-c1/20 text-c1 border-c1/20 flex items-center gap-1 rounded-full border px-4 py-2 text-sm font-semibold">
                    <CalendarIcon className="size-4" />
                    100% Free Consultation
                </span>
                <Title
                    text="Ready to Transform Your {Financial Future}?"
                    description="Take the first step toward financial freedom today. Schedule a free consultation and discover how we can help you achieve your goals."
                    className="mx-auto max-w-3xl text-balance"
                    invert
                />

                <div className="xs:flex-row mt-6 flex flex-col gap-3">
                    <Button label="Schedule your Free Consultation" icon={ArrowRightIcon} />
                    <Button variant="whatsapp" label="Whatsapp Direct" icon={MessageCircleIcon} iconLeft />
                </div>
                <div className="flex flex-col items-center justify-center gap-6 border-t border-slate-800 pt-8 text-slate-400 md:flex-row">
                    <div className="flex items-center gap-2">
                        <PhoneIcon className="h-5 w-5 text-yellow-500" />
                        <span className="font-semibold text-slate-200">{info.phone}</span>
                    </div>
                    <div className="hidden text-slate-700 md:block">|</div>
                    <div className="text-sm italic">Response in less than 24 hours</div>
                </div>
            </div>
        </section>
    );
}
