import { useAppearance } from '@/hooks/common/use-appearance';
import { cn } from '@/lib/utils';
import type { InfoT, ScheduleT, ServiceAreaT, ServiceT, SocialT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ArrowRight, MenuIcon, MoonIcon, PhoneIcon, Sun, XIcon } from 'lucide-react';
import { useState } from 'react';
import Button from '../button';
import Logo from '../logo';
import FormFloating, { useFormFloating } from '../sections/form-floating';
import SocialItem from '../social-item';
import { HeaderNavBanner1 } from './header-nav-banner';
import HeaderNavOption from './header-nav-option';
import HeaderNavSubmenu from './header-nav-submenu';
import HeaderNavSubOption from './header-nav-suboption';

export default function Header({ className = '' }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { info, parentServices, serviceAreas, schedules, socials } = usePage<{
        info: InfoT;
        parentServices: ServiceT[];
        serviceAreas: ServiceAreaT[];
        schedules: ScheduleT[];
        socials: SocialT[];
    }>().props;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return (
        <header className={cn('dark:bg-c3 sticky top-0 z-50 bg-white shadow-lg', className)}>
            <div className="relative h-24 px-5 py-2">
                <nav className="container mx-auto flex h-full items-center justify-between gap-3">
                    <Logo className="h-full py-4 lg:hidden" />
                    <div
                        className={cn('fixed inset-0 z-1 cursor-pointer bg-black/10 backdrop-blur-xs lg:hidden', { hidden: !menuOpen })}
                        onClick={() => setMenuOpen(false)}
                    />
                    <div className="flex-1" />
                    <ul
                        className={cn(
                            'flex gap-1',
                            'scroll-style dark:bg-c3 xs:max-w-xs fixed top-0 right-0 bottom-0 z-2 mx-auto flex size-full flex-col gap-x-1 gap-y-5 overflow-y-auto bg-white p-5 transition-all duration-300',
                            { '-right-full': !menuOpen },
                            'lg:static lg:left-0 lg:w-auto lg:max-w-none lg:flex-row lg:overflow-y-visible lg:bg-transparent lg:p-0',
                        )}
                    >
                        <li className="dark:bg-c3 sticky top-0 z-20 mb-5 flex h-16 items-center justify-between gap-3 border-b border-b-gray-200 bg-white pb-5 lg:hidden dark:border-b-white/10">
                            <Logo className="h-full" />
                            <MenuButton isOpen={menuOpen} onClick={() => setMenuOpen((p) => !p)} />
                        </li>
                        <HeaderNavOption label="HOME" href={route('web.home')} />
                        <HeaderNavOption label="ABOUT US" href={route('web.about')} />
                        <HeaderNavOption label="SERVICES" href={route('web.services')} className="static">
                            <HeaderNavSubmenu title="" banner={<HeaderNavBanner1 />} description="">
                                {parentServices.map((service, index) => (
                                    <HeaderNavSubOption
                                        key={index}
                                        title={service.name}
                                        image={service.image?.url}
                                        feat={service.tagline}
                                        desc={service.description}
                                        href={route('web.service', service.slug)}
                                    />
                                ))}
                            </HeaderNavSubmenu>
                        </HeaderNavOption>
                        <Logo className="hidden h-full py-4 lg:flex" />
                        <HeaderNavOption label="AREAS" href={route('web.service-areas')} className="static">
                            <HeaderNavSubmenu title="" banner={<HeaderNavBanner1 />} description="">
                                {serviceAreas.map((area, index) => (
                                    <HeaderNavSubOption
                                        key={index}
                                        title={area.title}
                                        image={area.images.thumbnail}
                                        feat={area.features}
                                        desc={area.description}
                                        href={route('web.service-area', area.slug)}
                                    />
                                ))}
                            </HeaderNavSubmenu>
                        </HeaderNavOption>

                        <HeaderNavOption label="GALLERY" href={route('web.gallery')} />
                        <HeaderNavOption label="MORE" href="#" disabled>
                            <HeaderNavSubOption title="CONTACT" image="" feat="" desc="" href={route('web.contact')} />
                            <HeaderNavSubOption title="FAQS" image="" feat="" desc="" href={route('web.faqs')} />
                            <HeaderNavSubOption title="BLOG" image="" feat="" desc="" href={route('web.posts')} />
                        </HeaderNavOption>

                        <li className={cn('sticky bottom-0 z-20 mt-auto flex flex-col gap-2', 'lg:hidden')}>
                            <FreeEstimateButton />
                        </li>
                        <li className={cn('sticky bottom-0 z-20 flex flex-col gap-2', 'lg:hidden')}>
                            <Button
                                as="a"
                                href={`tel:${info.phone}`}
                                label={`${formattedPhone}`}
                                icon={PhoneIcon}
                                iconLeft
                                className="text-c2 bg-white"
                            />
                        </li>
                        <div className="bg-c4 flex flex-col justify-between p-3 lg:hidden dark:bg-transparent">
                            {schedules.map((schedule) => (
                                <div key={schedule.id} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                                    <p>{schedule.days}</p>
                                    <p>{schedule.hours}</p>
                                </div>
                            ))}
                            <div className="flex items-center gap-3 pt-4">
                                {socials.map((s) => (
                                    <SocialItem key={s.id} social={s} size="lg" className="rounded-full border border-white/10 p-1" />
                                ))}
                            </div>
                        </div>
                    </ul>
                    <div className="flex flex-1 items-center justify-end gap-3">
                        <ThemeButton />
                        {/* <FreeEstimateButton className="hidden sm:flex" /> */}
                        <FormFloating />
                        <MenuButton isOpen={menuOpen} onClick={() => setMenuOpen((p) => !p)} className="lg:hidden" />
                    </div>
                </nav>
            </div>
        </header>
    );
}

function FreeEstimateButton({ className = '' }) {
    const { setOpen } = useFormFloating();
    return (
        <Button type="button" onClick={() => setOpen(true)} label="GET A QUOTE" icon={ArrowRight} className={cn('my-3 uppercase', className)} />
    );
}

function ThemeButton() {
    const { isDark, updateAppearance } = useAppearance();

    return (
        <button
            onClick={() => updateAppearance(isDark ? 'light' : 'dark')}
            className="relative flex size-9 items-center justify-center rounded-full outline-0 transition-opacity duration-300 hover:opacity-50"
        >
            <Sun className={cn('absolute top-1/2 left-1/2 size-4 -translate-1/2 text-yellow-500 transition-all duration-300', { hidden: !isDark })} />
            <MoonIcon className={cn('size-4 text-gray-600 transition-all duration-300', { hidden: isDark })} />
        </button>
    );
}

function MenuButton({ isOpen, onClick, className = '' }: { isOpen: boolean; onClick: () => void; className?: string }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                'hover:bg-c1-accent/5 dark:hover:bg-c1/5 hover:text-c1-accent dark:hover:text-c1 relative flex size-12 items-center justify-center rounded-xs border outline-0 transition-all duration-300',
                className,
            )}
        >
            <MenuIcon className={cn('absolute top-1/2 left-1/2 size-7 -translate-1/2 transition-all duration-300', { hidden: isOpen })} />
            <XIcon className={cn('size-5 transition-all duration-300', { hidden: !isOpen })} />
        </button>
    );
}
