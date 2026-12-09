import Contact from '@/components/guest/sections/contact';
import CtaContact from '@/components/guest/sections/cta-contact';
import Map from '@/components/guest/sections/map';
import { DefaultLayout } from '@/layouts/guest';
import { statics } from '@/lib/utils';

export default function ContactPage() {
    return (
        <DefaultLayout
            title="Contact Us"
            breadcrumbs={{
                title: 'GET A FREE ESTIMATE.',
                subTitle: 'On-site or virtual estimate within 24 hours. Photo report, line-item quote, no obligation — no pressure.',
                badge: 'FREE ESTIMATE',
                bgImage: statics('services.webp'),
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'FREE ESTIMATE', href: route('web.contact') },
                ],
            }}
        >
            <Contact />
            <Map className="container mx-auto aspect-4/3 h-170 w-full content-center justify-center px-5 py-20" />
            <CtaContact />
        </DefaultLayout>
    );
}
