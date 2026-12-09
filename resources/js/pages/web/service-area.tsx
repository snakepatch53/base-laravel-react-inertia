import CtaContact from '@/components/web/sections/cta-contact';
import FeaturesWhyChooseUs from '@/components/web/sections/features-why-choose-us';
import ServiceAreas from '@/components/web/sections/service-areas';
import Services from '@/components/web/sections/services';
import { DefaultLayout } from '@/layouts/web';
import type { ServiceAreaT, ServiceT } from '@/types';
export default function ServiceArea({ serviceArea, parentServices }: { serviceArea: ServiceAreaT; parentServices: ServiceT[] }) {
    return (
        <DefaultLayout
            title={`Landscaping Services in ${serviceArea.title}`}
            breadcrumbs={{
                title: `SERVICES IN ${serviceArea.title.toUpperCase()}`,
                subTitle: serviceArea.description,

                bgImage: serviceArea.images.full,
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'SERVICES', href: route('web.services') },
                    { title: serviceArea.title.toUpperCase(), href: route('web.service', serviceArea.slug) },
                ],
            }}
        >
            <Services
                title={{
                    text: `Our Services in ${serviceArea.title}`,
                    description: `We offer comprehensive ${parentServices.map((service) => service.name).join(', ')} services throughout ${serviceArea.title}`,
                }}
            />
            <FeaturesWhyChooseUs title={{ text: `AREAS WE SERVE IN ${serviceArea.title} COUNTY ` }} features={serviceArea.features_list} />
            <ServiceAreas
                title={{
                    text: 'We Also Serve Nearby Areas',
                    description: `In addition to ${serviceArea.title}, we provide services throughout the region:`,
                }}
            />
            <CtaContact />
        </DefaultLayout>
    );
}
