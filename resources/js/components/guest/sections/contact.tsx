import { LucideIcon } from '@/components/common/lucide-icon';
import { cn } from '@/lib/utils';
import { InfoT, ScheduleT, SocialT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ArrowRight, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import ContactForm from '../contact-form';
import Title from '../title';
// vamos a hacer una constante de info en la que traeremos la informacion de la pagina

export default function Contact({ className = '' }) {
    const { info, schedules } = usePage<{ info: InfoT; schedules: ScheduleT[]; socials: SocialT[] }>().props;
    const googleLink = `https://search.google.com/local/writereview?placeid=${info.google_place_id}`;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');

    const scheduleInfo = schedules.map((schedule) => ({
        days: schedule.days,
        hours: schedule.hours,
    }));
    const contactInfo = [
        {
            icon: PhoneIcon,
            title: scheduleInfo[0]?.days + ' - ' + scheduleInfo[0]?.hours,
            value: formattedPhone,
            link: 'tel:' + info.phone,
            className: '[&_.value]:truncate',
        },
        { icon: MailIcon, title: 'Reply within 24h', value: info.email, link: 'mailto:' + info.email, className: '[&_.value]:truncate' },
        { icon: MapPinIcon, title: 'Visit by appointment', value: info.address, link: googleLink },
    ];

    const banner = [
        `We call within 4 business hours to schedule.`,
        `On-site visit takes 30–60 minutes.`,
        `Photo report and line-item quote within 24h.`,
        `No obligation. No pressure. No surprise fees`,
    ];

    return (
        <section className={cn('px-5 py-20 dark:bg-black/10', className)}>
            <div className="container mx-auto flex flex-col gap-5">
                <div className="flex flex-col gap-5 lg:flex-row">
                    <div className="flex h-full flex-1 flex-col gap-y-4">
                        <Title badge="REQUEST A QUOTE" text="TELL US ABOUT YOUR PROJECT." size="md" className="text-left" />
                        <ContactForm
                            forceNative
                            withLabels
                            className="h-full flex-1 rounded-xs border border-gray-200 bg-white p-8 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5"
                        />
                    </div>
                    <div className="flex flex-1 flex-col gap-y-6 lg:max-w-lg">
                        <div className="bg-c2 rounded-xs border p-8 dark:border-white/15 dark:bg-white/5">
                            <div className="flex flex-col gap-6">
                                <div>
                                    <p className="text-c1 text-xs font-semibold tracking-[0.35em] uppercase">24-HOUR EMERGENCY</p>
                                    <h3 className="mt-2 text-3xl font-semibold text-white">OR CALL US DIRECTLY</h3>
                                </div>
                                <div className="flex flex-col">
                                    {contactInfo.map((contact, index) => (
                                        <a
                                            key={index}
                                            href={contact.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={cn(
                                                'flex items-start border-b border-white/10 p-4 hover:bg-white/5 dark:hover:bg-white/10',
                                                contact?.className || '',
                                            )}
                                        >
                                            <span className="text-c1 flex size-10 min-w-12 items-center justify-center rounded-full">
                                                <LucideIcon icon={contact.icon} className="mt-0.5 size-5 shrink-0" />
                                            </span>
                                            <div className="my-auto">
                                                <h4 className="font-c2 font-bold text-white">{contact.value}</h4>
                                                <div className="grid">
                                                    <div className="value text-sm text-gray-300">{contact.title}</div>
                                                </div>
                                            </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="bg-c4 rounded-xs border border-gray-200 p-8 dark:border-white/10 dark:bg-white/5">
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-c1 text-xs font-semibold uppercase">WHAT TO EXPECT</p>
                                    <h4 className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">HOW FREE ESTIMATES WORK</h4>
                                </div>
                            </div>
                            <div className="mt-6 grid gap-3">
                                {banner.map((schedule, index) => (
                                    <div key={index} className="flex items-start gap-3 rounded-xl border-t p-4 dark:bg-white/5">
                                        <ArrowRight className="text-c1 size-3" />
                                        <span className="text-sm font-medium text-gray-900 dark:text-white">{schedule}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
