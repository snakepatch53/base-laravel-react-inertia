import { statics } from '@/lib/utils';
import type { InfoT, ScheduleT } from '@/types';
import { Link, usePage } from '@inertiajs/react';
import { ArrowRight, CircleCheckBigIcon, Clock10Icon, PhoneIcon, ShieldIcon } from 'lucide-react';
import Button from '../button';

export function HeaderNavBanner1() {
    const { info, schedules } = usePage<{ info: InfoT; schedules: ScheduleT[] }>().props;
    const formattedPhone = info.phone.replace(/^\+1\s*/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
    return (
        <div className="bg-c2 dark:bg-c1/10 flex h-full flex-col gap-5 rounded-xs border border-transparent p-5 text-white">
            <div className="text-c1 flex items-center gap-2 text-sm font-semibold uppercase">FREE NO OBLIGATION</div>
            <span className="text-2xl font-bold uppercase">Free estimate in 24 hours</span>
            <p className="text-md opacity-90">
                On-site inspection with photo report. Insurance-claim help included. Serving Pittsburgh, Allegheny, Westmoreland, Fayette & Washington
                counties.
            </p>
            {schedules.map((schedule) => (
                <div key={schedule.id} className="flex items-center gap-2">
                    <Clock10Icon size={15} />
                    <span className="text-sm opacity-90">
                        {schedule.days} : {schedule.hours}
                    </span>
                </div>
            ))}
            <div className="flex items-center gap-2">
                <ShieldIcon size={15} />
                <span className="text-sm opacity-90">Emergency Service in 24h</span>
            </div>
            <Button as="a" href={route('web.contact')} label="GET FREE ESTIMATE" icon={ArrowRight} invert className="justify-between shadow-none" />
            <div className="flex items-center gap-2">
                <PhoneIcon size={15} />
                <a href={`tel:${info.phone}`} className="text-sm opacity-90">
                    Or call {formattedPhone}
                </a>
            </div>
            <div className="bg-c1 absolute top-0 right-40 h-20 w-20 -translate-x-1/2 -translate-y-0.5 rounded-full opacity-30 blur-2xl" />
        </div>
    );
}

export function HeaderNavBanner2() {
    const features = ['Free inspection Included', '10-year warranty available', 'Emergency repairs available'];
    return (
        <div className="bg-c1 dark:bg-c1/10 dark:border-c1 flex h-full flex-col overflow-hidden rounded-xl text-white">
            {/* Contenedor de la imagen */}
            <div className="relative">
                <img
                    src={statics('service-banner.webp')}
                    alt="Michael's Public Adjusting Services"
                    className="aspect-square w-full object-cover sm:aspect-16/12"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/70 to-transparent" />
                {/* Overlay oscuro opcional para que el texto resalte más sobre la imagen */}
                <div className="absolute inset-0 bg-black/20"></div>
            </div>

            {/* Contenedor del contenido con margen negativo para el traslape */}
            <div className="px-5 pb-6">
                {/* Títulos superpuestos */}
                <div className="relative z-10 -mt-14 text-left uppercase">
                    <div className="mb-1 flex items-start justify-start gap-2">
                        {/* Ícono de fuego opcional como en la foto */}
                        <span className="flex items-center gap-1 text-sm font-bold text-[#FFBB6A]">🔥 LIMITED TIME OFFER</span>
                    </div>
                    <h2 className="text-lg leading-tight font-bold text-white drop-shadow-lg">Winter Roofing Special</h2>
                </div>

                {/* Resto del contenido (15% OFF, etc) */}
                <div className="mt-6 flex flex-col items-start">
                    <div className="mb-4 text-start">
                        <span className="block text-5xl font-black italic">15% OFF</span>
                        <span className="text-sm opacity-90">All roofing installation and repair services</span>
                    </div>

                    <div className="mb-6 w-full max-w-62.5 space-y-2">
                        {features.map((feature) => (
                            <div key={feature} className="flex items-center gap-2">
                                <div className="rounded-full bg-white/20 p-0.5">
                                    <CircleCheckBigIcon className="size-3 text-white" />
                                </div>
                                <small className="font-medium">{feature}</small>
                            </div>
                        ))}
                    </div>

                    <Button
                        size="md"
                        variant="solid"
                        as={Link}
                        href={route('web.contact')}
                        label="Get Your Free Quote"
                        invert
                        className="text-c1 w-full rounded-xl py-6 font-bold shadow-xl"
                    />
                </div>

                {/* ... Resto de tu código de contacto ... */}
            </div>
        </div>
    );
}
