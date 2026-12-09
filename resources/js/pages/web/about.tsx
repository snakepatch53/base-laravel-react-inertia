import About from '@/components/web/sections/about';
import AboutReviews from '@/components/web/sections/about-reviews';
import CtaContact from '@/components/web/sections/cta-contact';
import Reason from '@/components/web/sections/reason';
import SwiperFeatures from '@/components/web/sections/swiper-features';
import { DefaultLayout } from '@/layouts/web';
import { statics } from '@/lib/utils';
import type { InfoT, ServiceAreaT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function AboutPage() {
    const { info } = usePage<{ info: InfoT; serviceAreas: ServiceAreaT[] }>().props;

    return (
        <DefaultLayout
            title="About Us"
            breadcrumbs={{
                title: `PITTSBURGH'S ROOFING EXPERTS`,
                subTitle: `${info.name} has built its reputation protecting homes across Western Pennsylvania. Family-owned, locally operated, and built on referrals — not advertising.`,
                badge: 'ABOUT US',
                bgImage: statics('services.webp'),
                items: [
                    { title: 'Home', href: route('web.home') },
                    { title: 'ABOUT', href: route('web.about') },
                ],
            }}
        >
            <About />
            <Reason />
            <SwiperFeatures />
            <AboutReviews />
            <CtaContact />
        </DefaultLayout>
    );
}
