import CtaContact from '@/components/web/sections/cta-contact';
import FaqsSectionHome from '@/components/web/sections/faqs-section-home';
import Gallery from '@/components/web/sections/gallery';
import HeroHome from '@/components/web/sections/hero-home';
import Process from '@/components/web/sections/process';
import Reviews from '@/components/web/sections/reviews';
import ServiceAreas from '@/components/web/sections/service-areas';
import Services from '@/components/web/sections/services';
import SwiperFeatures from '@/components/web/sections/swiper-features';
import WhyChooseUs from '@/components/web/sections/why-choose-us';
import { DefaultLayout } from '@/layouts/web';

export default function Home() {
    return (
        <DefaultLayout>
            <HeroHome />
            <SwiperFeatures />
            <Services />
            <Gallery />
            <Process />
            <WhyChooseUs />
            <ServiceAreas />
            <Reviews />
            <FaqsSectionHome />
            <CtaContact />
        </DefaultLayout>
    );
}
