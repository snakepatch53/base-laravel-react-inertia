import { cn } from '@/lib/utils';
import { PartnerT } from '@/types';
import { usePage } from '@inertiajs/react';
import { ShieldIcon } from 'lucide-react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

export default function Partners({ className = '' }) {
    const { partners } = usePage<{ partners: PartnerT[] }>().props;

    return (
        <section className={cn('bg-muted/30 dark:bg-c1/5 px-5 py-10', className)}>
            <div className="container mx-auto flex flex-col">
                <div className="flex flex-col gap-2 text-center">
                    <div className="flex flex-col items-center justify-center gap-2 text-center text-sm font-semibold text-balance uppercase lg:flex-row">
                        <ShieldIcon className="text-c1 size-5 shrink-0" />
                        We Work With All Major Insurance Companies
                    </div>
                    <small className="opacity-70">Licensed public adjusters representing policyholders with any insurance carrier</small>
                </div>
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    spaceBetween={30}
                    autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    breakpoints={{ 480: { slidesPerView: 2 }, 640: { slidesPerView: 3 }, 768: { slidesPerView: 4 } }}
                    className="w-full min-w-0"
                >
                    {partners.map((partner) => (
                        <SwiperSlide key={partner.id} className="py-5">
                            <img
                                className="mx-auto aspect-video w-full max-w-50 object-contain text-lg font-bold text-white grayscale transition-all duration-300 group-hover:scale-110 hover:grayscale-0"
                                src={partner.image_url}
                                alt={partner.name}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <small className="text-center opacity-70">
                    <b className="text-c1">+ Many More</b> - We represent clients with all insurance providers
                </small>
            </div>
        </section>
    );
}
