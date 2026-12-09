import CtaContact from '@/components/guest/sections/cta-contact';
import FaqsSectionHome from '@/components/guest/sections/faqs-section-home';
import Gallery from '@/components/guest/sections/gallery';
import HeroHome from '@/components/guest/sections/hero-home';
import Process from '@/components/guest/sections/process';
import Reviews from '@/components/guest/sections/reviews';
import ServiceAreas from '@/components/guest/sections/service-areas';
import Services from '@/components/guest/sections/services';
import SwiperFeatures from '@/components/guest/sections/swiper-features';
import WhyChooseUs from '@/components/guest/sections/why-choose-us';
import { DefaultLayout } from '@/layouts/guest';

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
