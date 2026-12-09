import { LucideIcon } from '@/components/common/lucide-icon';
import { InfoT, SocialT } from '@/types';
import { usePage } from '@inertiajs/react';
import { CircleCheckIcon, Clock10Icon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import ContactForm from '../contact-form';
import Title from '../title';

export default function ContactHome() {
    const { info } = usePage<{ info: InfoT; socials: SocialT[] }>().props;
    const contactInfo = [
        {
            icon: MapPinIcon,
            title: 'Location',
            value: info.address,
            link: `https://search.google.com/local/writereview?placeid=${info.google_place_id}`,
        },
        { icon: PhoneIcon, title: 'Phone', value: info.phone, link: 'tel:' + info.phone, className: '[&_.value]:truncate' },
        { icon: MailIcon, title: 'Email', value: info.email, link: 'mailto:' + info.email, className: '[&_.value]:truncate' },
        { icon: Clock10Icon, title: 'Fast Response Time', value: 'Free estimates provided within 24-48 hours', link: '#' },
    ];

    const features = [
        'Licensed & Insured Contractors',
        `${new Date().getFullYear() - Number(info.founded)}+ Years of Experience`,
        'Premium Materials & Workmanship',
        'Competitive Pricing & Financing Available',
    ];
    return (
        <section className="bg-linear-to-br from-[#0b121f] to-[#010306] px-5 py-20">
            <div className="container mx-auto flex w-full flex-col items-center justify-between gap-10 lg:flex-row">
                <div className="flex-3">
                    <Title
                        text="Get Your Free Estimate Today"
                        description="Ready to start your home renovation project? Fill out the form and our team will contact you within 24 hours with a detailed, no-obligation estimate."
                        className="mx-auto text-left"
                        size="lg"
                        invert
                    />
                    <div className="animate-fade-in-up flex flex-col justify-center gap-4 delay-300">
                        {contactInfo.map((info, index) => (
                            <a key={index} href={info.link} className="flex items-start gap-3 rounded-xl" target="_blank" rel="noopener noreferrer">
                                <span className="bg-c1 flex size-12 min-w-12 items-center justify-center rounded-full text-white">
                                    <LucideIcon icon={info.icon} className="mt-0.5 size-5 shrink-0" />
                                </span>
                                <div className="my-auto grid">
                                    <h4 className="text-lg font-bold text-white">{info.title}</h4>
                                    <p className="truncate text-gray-300">{info.value}</p>
                                </div>
                            </a>
                        ))}
                    </div>
                    <div className="border-c1 bg-c1/15 xs:p-10 mt-10 grid gap-4 rounded-2xl border-2 p-5">
                        <span className="text-2xl text-white">Why Choose Us</span>
                        {features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-2">
                                <span className="text-c1 flex size-8 min-w-8 items-center justify-center rounded-full">
                                    <LucideIcon icon={CircleCheckIcon} className="mt-0.5 size-5 shrink-0" />
                                </span>
                                <p className="text-gray-300">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="xs:p-8 w-full flex-2 rounded-2xl border border-white/20 bg-gray-200 p-5 shadow-lg backdrop-blur-lg lg:w-auto dark:border-white/5 dark:bg-white/5">
                    <ContactForm />
                </div>
            </div>
        </section>
    );
}
