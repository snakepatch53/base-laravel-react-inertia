import { GoogleTranslateDropdown } from '@/components/common/google-translate';
import { cn } from '@/lib/utils';
import { InfoT, ScheduleT, SocialT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ClockIcon, PhoneIcon, ShieldIcon, UserIcon } from 'lucide-react';
import SocialItem from '../social-item';

export default function HeaderTop({ className = '' }) {
    const { info, socials, schedules } = usePage<{ info: InfoT; socials: SocialT[]; schedules: ScheduleT[] }>().props;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');

    return (
        <div className={cn('bg-c2 sticky top-0 px-5 py-2.5 transition-all duration-300 md:max-h-16 md:translate-y-0 md:opacity-100', className)}>
            <div className="container mx-auto flex items-center justify-between text-[13px] leading-5 text-gray-200 md:text-sm">
                <div className="flex items-center gap-4">
                    <a href={`tel:${info.phone}`} className="hover:text-c1 flex items-center gap-1.5 transition-colors">
                        <PhoneIcon className="size-3.5 shrink-0" />
                        <div className="grid">
                            <span className="truncate font-semibold tracking-wide">{formattedPhone}</span>
                        </div>
                    </a>
                    <div className="hidden h-4 border-l bg-gray-500 md:flex" />
                    <div className="hidden items-center md:flex">
                        <ClockIcon className="mr-1.5 size-3.5 shrink-0" />
                        <div className="grid">
                            <span className="truncate text-[13px] leading-5 md:text-sm">
                                {schedules.map((s) => (
                                    <ScheduleItem key={s.id} schedule={s} />
                                ))}
                            </span>
                        </div>
                    </div>
                    <div className="hidden h-4 border-l bg-gray-500 lg:flex" />
                    <div className="hidden items-center lg:flex">
                        <ShieldIcon className="mr-1.5 size-3.5 shrink-0" />
                        <div className="grid">
                            <span className="truncate text-[13px] leading-5 md:text-sm">Licensed · Insured · Bonded</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <GoogleTranslateDropdown />
                    <div className="hidden h-4 border-l bg-gray-500 md:flex" />
                    <Link
                        href={route('guest.login')}
                        className="hover:text-c1 flex items-center gap-1.5 text-[13px] font-bold tracking-wide transition-colors md:text-sm"
                    >
                        <UserIcon className="size-3.5 shrink-0" />
                        <span>Portal Client</span>
                    </Link>
                    <div className="hidden h-4 border-l bg-gray-500 md:flex" />
                    <div className="hidden items-center md:flex">
                        {socials.slice(0, 3).map((s) => (
                            <SocialItem className="-my-1" key={s.id} social={s} size="lg" />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
function ScheduleItem({ schedule }: { schedule: ScheduleT }) {
    return (
        <div>
            {schedule.days}: {schedule.hours}
        </div>
    );
}
