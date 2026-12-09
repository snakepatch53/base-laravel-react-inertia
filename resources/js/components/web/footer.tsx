import { cn } from '@/lib/utils';
import type { InfoT, ScheduleT, ServiceAreaT, ServiceT, SocialT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import Logo from './logo';
import SocialItem from './social-item';

export default function Footer() {
    const { info, socials, parentServices, serviceAreas, schedules } = usePage<{
        info: InfoT;
        socials: SocialT[];
        parentServices: ServiceT[];
        serviceAreas: ServiceAreaT[];
        schedules: ScheduleT[];
    }>().props;

    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return (
        <footer className="bg-c2 text-white">
            <div className="px-5 py-12 sm:py-20">
                <div className="container mx-auto grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-5">
                    {/* Brand */}
                    <div className="flex flex-col gap-2">
                        <Logo className="mb-4 h-auto w-36" />
                        <p className="text-sm text-balance hyphens-auto text-gray-300">
                            Roof repair & replacement — protecting your home, one shingle at a time. Serving Pittsburgh and 4 surrounding PA counties
                            — locally rooted, owner-operated.
                        </p>
                        {/* Contact (mobile only) */}
                        <div className="mt-4 space-y-2 lg:hidden">
                            <LinkItem as="a" href={`tel:${info.phone.replace(/\D/g, '')}`} className="text-sm">
                                <PhoneIcon className="icon" /> {formattedPhone}
                            </LinkItem>
                            <LinkItem as="a" href={`mailto:${info.email}`} className="text-sm">
                                <MailIcon className="icon" /> <span className="truncate">{info.email}</span>
                            </LinkItem>
                            <LinkItem as="div" className="text-sm">
                                <ClockIcon className="icon" /> {schedules.map((s) => `${s.days}: ${s.hours}`).join(', ')}
                            </LinkItem>
                            <LinkItem as="div" className="text-sm">
                                <MapPinIcon className="icon" /> {info.address}
                            </LinkItem>
                        </div>

                        <div className="flex items-center gap-3 pt-4">
                            {socials.slice(0, 3).map((s) => (
                                <SocialItem key={s.id} social={s} size="lg" className="rounded-full border border-white/10 p-2" />
                            ))}
                        </div>
                    </div>

                    {/* Mobile: Services + Company side-by-side */}
                    <div className="grid grid-cols-2 gap-6 lg:hidden">
                        <div>
                            <Section title="SERVICES">
                                {parentServices.map((s) => (
                                    <LinkItem key={s.id} label={s.name} href={route('web.service', s.slug)} />
                                ))}
                            </Section>
                        </div>
                        <div>
                            <Section title="COMPANY">
                                <LinkItem as="a" href={route('web.about')} label="About Us" />
                                <LinkItem as="a" href={route('web.faqs')} label="FAQs" />
                                <LinkItem as="a" href={route('web.service-areas')} label="Service Areas" />
                                <LinkItem as="a" href={route('web.contact')} label="Free Estimate" />
                                <LinkItem as="a" href={route('web.privacy-policy')} label="Privacy Policy" />
                                <LinkItem as="a" href={route('web.terms-and-conditions')} label="Terms & Conditions" />
                            </Section>
                        </div>
                    </div>

                    {/* Services (desktop) */}
                    <div className="hidden lg:block">
                        <Section title="Services">
                            {parentServices.map((s) => (
                                <LinkItem key={s.id} label={s.name} href={route('web.service', s.slug)} />
                            ))}
                        </Section>
                    </div>

                    {/* Company Info (desktop) */}
                    <div className="hidden lg:block">
                        <Section title="COMPANY">
                            <LinkItem as="a" href={route('web.about')} label="About Us" />
                            <LinkItem as="a" href={route('web.faqs')} label="FAQs" />
                            <LinkItem as="a" href={route('web.service-areas')} label="Service Areas" />
                            <LinkItem as="a" href={route('web.contact')} label="Free Estimate" />
                                <LinkItem as="a" href={route('web.privacy-policy')} label="Privacy Policy" />
                                <LinkItem as="a" href={route('web.terms-and-conditions')} label="Terms & Conditions" />
                        </Section>
                    </div>

                    {/* Service Areas (desktop) */}
                    <div className="hidden lg:block">
                        <Section title="Service Areas">
                            {serviceAreas.map((area) => (
                                <LinkItem key={area.id} label={area.title} href={route('web.service-area', area.slug)} />
                            ))}
                        </Section>
                    </div>

                    {/* Contact (desktop) */}
                    <div className="hidden lg:block">
                        <Section title="CONTACT">
                            <LinkItem as="a" href={`tel:${info.phone.replace(/\D/g, '')}`} className="text-sm">
                                <PhoneIcon className="icon" /> {formattedPhone}
                            </LinkItem>
                            <LinkItem as="a" href={`mailto:${info.email}`} className="text-sm">
                                <MailIcon className="icon" /> <span className="truncate">{info.email}</span>
                            </LinkItem>
                            <LinkItem as="div" className="text-sm">
                                <MapPinIcon className="icon" /> {info.address}
                            </LinkItem>
                            <LinkItem as="div" className="text-sm">
                                <ClockIcon className="icon" /> {schedules.map((s) => `${s.days}: ${s.hours}`).join(', ')}
                            </LinkItem>
                        </Section>
                    </div>
                </div>
            </div>
            {/* Bottom Bar */}
            <div className="border-t border-white/5">
                <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-6 py-4 text-center text-xs text-white/50 md:flex-row">
                    <span>
                        © {new Date().getFullYear()} {info.name}. {info.address}
                    </span>
                    <div className="px-6 py-3 text-center text-[11px] text-white/30">
                        Website designed & developed by{' '}
                        <a
                            href="https://lbsupp.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white/50 hover:underline"
                            style={{ fontWeight: 500 }}
                        >
                            Latinos Business Support
                        </a>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-4 md:justify-end">
                        <Link href={route('web.privacy-policy')} className="hover:text-c1 text-white/50 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href={route('web.terms-and-conditions')} className="hover:text-c1 text-white/50 transition-colors">
                            Terms &amp; Conditions
                        </Link>
                        <span>Licensed &amp; Insured</span>
                    </div>
                </div>
            </div>
            {/* Developer Credit */}
            {/* <div className="border-t border-white/5 py-5">
                <div className="container mx-auto px-6 py-3 text-center text-[11px] text-white/30">
                    Website designed & developed by{' '}
                    <a
                        href="https://lbsupp.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/50 hover:underline"
                        style={{ fontWeight: 500 }}
                    >
                        Latinos Business Support
                    </a>
                </div>
            </div> */}
        </footer>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <h4 className="font-c2 text-c1 mb-4 text-sm font-bold tracking-widest uppercase">{title}</h4>
            <div className="flex flex-col gap-2">{children}</div>
        </div>
    );
}

function LinkItem<T extends React.ElementType = typeof Link>({
    as,
    label,
    children,
    className = '',
    ...props
}: {
    as?: T;
    label?: string;
    children?: React.ReactNode;
    className?: string;
} & React.ComponentPropsWithoutRef<T>) {
    const Component = as || Link;
    return (
        <Component
            {...props}
            className={cn(
                'hover:text-c1 flex gap-2 text-balance text-gray-300 transition-colors [&_.icon]:mt-1 [&_.icon]:size-4.5 [&_.icon]:shrink-0',
                className,
            )}
        >
            {label}
            {children}
        </Component>
    );
}
