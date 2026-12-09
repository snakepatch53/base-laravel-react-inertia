import Link from '@/components/common/link';
import { LucideIcon } from '@/components/common/lucide-icon';
import Button from '@/components/web/button';
import CtaContact from '@/components/web/sections/cta-contact';
import Process from '@/components/web/sections/process';
import { DefaultLayout } from '@/layouts/web/default-layout';
import { cn, statics } from '@/lib/utils';
import type { ServiceT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function ServicesPage() {
    return (
        <DefaultLayout
            title="Our Services"
            breadcrumbs={{
                title: 'SERVICES WE PROVIDE IN PENNSYLVANIA',
                subTitle: 'We provide a wide range of services to help you achieve your goals.',
                badge: 'EXPRORE OUR SERVICES',
                bgImage: statics('services.webp'),
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'SERVICES', href: route('web.services') },
                ],
            }}
        >
            <ServicesList />
            <Process />
            <CtaContact />
        </DefaultLayout>
    );
}

function ServicesList({ className = '' }) {
    const { parentServices } = usePage<{ parentServices: ServiceT[] }>().props;

    return (
        <section className={cn('dark:bg-c1/5 bg-slate-50 px-5 py-20', className)}>
            <div className="container mx-auto grid gap-8 lg:gap-10">
                {parentServices.map((service, index) => (
                    <ServiceCard key={service.id} service={service} index={index} />
                ))}
            </div>
        </section>
    );
}

function ServiceCard({ service, index }: { service: ServiceT; index: number }) {
    return (
        <article className="group overflow-hidden rounded-xs border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-white/10 dark:bg-white/5">
            <div
                className={cn('grid lg:grid-cols-2', {
                    'lg:[&_.service-media]:order-2': index % 2 === 0,
                })}
            >
                <div className="service-media relative min-h-72 overflow-hidden bg-slate-200 dark:bg-slate-900/60">
                    <img
                        src={service.image?.url || statics('services.webp')}
                        alt={service.name}
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-x-4 bottom-4 inline-flex w-fit items-center gap-2 rounded-xs bg-white px-3 py-1.5 text-sm text-black backdrop-blur-sm">
                        <span className="bg-c1 inline-flex size-7 items-center justify-center rounded-xs">
                            <LucideIcon icon={service.icon} className="size-4 text-white" />
                        </span>
                        <span>{service.projects}+ projects</span>
                    </div>
                </div>

                <div className="grid gap-5 p-6 lg:p-8">
                    <div className="grid gap-2">
                        <h3 className="font-c2 text-c2 text-3xl font-bold uppercase dark:text-gray-200">{service.name}</h3>
                        <p className="text-c1 text-lg font-semibold">{service.tagline}</p>
                        <p className="text-c2/75 dark:text-gray-300">{service.description}</p>
                    </div>

                    {service.features_list?.length > 0 && (
                        <ul className="flex flex-wrap gap-2">
                            {service.features_list.slice(0, 4).map((feature, featureIndex) => (
                                <li
                                    key={`${service.id}-feature-${featureIndex}`}
                                    className="bg-c4 rounded-xs border border-slate-200 px-3 py-1 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-gray-200"
                                >
                                    {feature}
                                </li>
                            ))}
                        </ul>
                    )}

                    {service.sub_services && service.sub_services.length > 0 && (
                        <div className="grid gap-2">
                            {service.sub_services.slice(0, 3).map((subService, subServiceIndex) => (
                                <div key={`${service.id}-subservice-${subServiceIndex}`} className="border-c1/60 border-l-2 pl-3 text-sm">
                                    <p className="text-c2 font-semibold uppercase dark:text-gray-100">{subService.title}</p>
                                    <p className="text-c2/70 line-clamp-2 dark:text-gray-300">{subService.desc}</p>
                                </div>
                            ))}
                        </div>
                    )}

                    <div>
                        <Button as={Link} href={route('web.service', service.slug)} label="View Service" className="w-full md:w-fit" />
                    </div>
                </div>
            </div>
        </article>
    );
}
