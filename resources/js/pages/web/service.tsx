import CtaContact from '@/components/web/sections/cta-contact';
import ServiceBanner from '@/components/web/sections/service-banner';
import ServiceCover from '@/components/web/sections/service-cover';
import ServiceOffert from '@/components/web/sections/service-offert';
import ServiceProcess from '@/components/web/sections/service-process';
import { DefaultLayout } from '@/layouts/web';
import type { ServiceT } from '@/types';

export default function Service({ service }: { service: ServiceT }) {
    return (
        <DefaultLayout
            title={service.name}
            breadcrumbs={{
                title: service.name.toUpperCase(),
                subTitle: service.description,
                badge: `SERVICE    ${service.projects}  PROJECTS DONE`,
                bgImage: service.image.url,
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'SERVICES', href: route('web.services') },
                    { title: service.name.toUpperCase(), href: route('web.service', service.slug) },
                ],
            }}
        >
            {/* <ServiceSection /> */}
            <ServiceCover service={service} />
            <ServiceBanner service={service} />
            <ServiceProcess />
            <ServiceOffert />
            <CtaContact />
        </DefaultLayout>
    );
}

// function ServiceSection({ className = '' }: { className?: string }) {
//     const { parentServices, service } = usePage<{
//         allServices: ServiceT[];
//         parentServices: ServiceT[];
//         service: ServiceT;
//     }>().props;
//     const [searchTerm, setSearchTerm] = useState<string>('');
//     const filteredServices = !searchTerm
//         ? parentServices
//         : parentServices.filter((service) => service.name.toLowerCase().includes(searchTerm.toLowerCase()));

//     return (
//         <section className={cn('dark:bg-c1/5 px-5 py-10', className)}>
//             <div className="container mx-auto flex min-h-screen flex-col-reverse gap-20 lg:flex-row">
//                 <Sidenav
//                     onSearch={(v) => setSearchTerm(v)}
//                     items={filteredServices.map((service) => ({ id: service.id, name: service.name }))}
//                     item={service}
//                     ButtonWrapper={({ service, children }) => (
//                         <Link href={route('web.service', filteredServices.find((s) => s.id === service.id).slug || '#')} preserveScroll>
//                             {children}
//                         </Link>
//                     )}
//                     className="top-28 h-fit flex-1 lg:sticky lg:max-w-xs"
//                 />
//                 <div className="flex-1">
//                     <MarkdownRender>{service.page}</MarkdownRender>
//                 </div>
//             </div>
//         </section>
//     );
// }
