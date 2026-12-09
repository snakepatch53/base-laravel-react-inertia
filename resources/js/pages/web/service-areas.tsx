import CtaContact from '@/components/web/sections/cta-contact';
import ServiceAreas from '@/components/web/sections/service-areas';
import ServiceTowns from '@/components/web/sections/service-towns';
import { DefaultLayout } from '@/layouts/web';
import { statics } from '@/lib/utils';

export default function ServiceAreasPage() {
    return (
        <DefaultLayout
            title="Service Areas"
            breadcrumbs={{
                title: 'WESTERN PENSILVANIA',
                subTitle:
                    'Top Roofing Solutions is headquartered in North Versailles Township and serves Pittsburgh plus four surrounding counties. 1416 Lincoln Hwy, North Versailles Township, PA.',
                badge: 'WHERE WE WORK',
                bgImage: statics('serviceareas.webp'),
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'SERVICE AREAS', href: route('web.service-areas') },
                ],
            }}
        >
            <ServiceAreas />
            <ServiceTowns />
            <CtaContact />
        </DefaultLayout>
    );
}

// serviceareas.webp
