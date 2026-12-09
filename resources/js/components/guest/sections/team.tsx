import { cn } from '@/lib/utils';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import Title from '../title';

export default function Team({ className = '' }) {
    const members = [
        { name: 'Luis Lugo', role: 'Founder & Owner', bio: '30+ years of landscaping experience. Leads every major project personally.' },
        { name: 'Carlos M.', role: 'Lead Landscaper', bio: 'Specializes in landscape design and irrigation system installation.' },
        { name: 'Miguel R.', role: 'Hardscaping Specialist', bio: 'Expert in patios, retaining walls, and stone/brick work.' },
        { name: 'Ana L.', role: 'Operations Manager', bio: 'Keeps projects on schedule and ensures customer satisfaction.' },
    ];

    return (
        <section className={cn('px-5 py-20', className)}>
            <div className="container mx-auto">
                <Title text="Meet Our Team" />
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    spaceBetween={15}
                    autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    breakpoints={{ 640: { slidesPerView: 2 }, 768: { slidesPerView: 3 }, 1024: { slidesPerView: 4 } }}
                    className="w-full min-w-0"
                >
                    {members.map((member, index) => (
                        <SwiperSlide key={index} className="px-1 py-3">
                            <div className="overflow-hidden rounded-lg border shadow-[0_2px_12px_rgba(0,0,0,0.08)] dark:border-white/10">
                                <div className="flex h-48 items-center justify-center bg-gray-50 dark:bg-white/5">
                                    <div className="bg-c1-accent/20 font-c2 text-c1-accent flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold">
                                        {member.name
                                            .split(' ')
                                            .map((n) => n[0])
                                            .join('')}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-c2 font-semibold dark:text-white">{member.name}</h3>
                                    <p className="text-c1-accent mb-2 text-xs" style={{ fontWeight: 500 }}>
                                        {member.role}
                                    </p>
                                    <p className="text-muted-foreground text-sm">{member.bio}</p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
