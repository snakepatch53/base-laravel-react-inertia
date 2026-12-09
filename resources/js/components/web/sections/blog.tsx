import { cn } from '@/lib/utils';
import { PostT } from '@/types';
import { usePage } from '@inertiajs/react';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import SinglePost from '../single-post';
import Title from '../title';

export default function Blog({ className = '' }) {
    const { posts } = usePage<{ posts: PostT[] }>().props;
    return (
        <section className={cn('dark:bg-c1/5 relative overflow-hidden bg-[#f5f6f8] px-5 py-16 md:py-20', className)}>
            <div className="container mx-auto">
                <Title text="Latest From Our Blog" description="Expert advice and insights on home renovation and improvement" size="lg" />
                <Swiper
                    modules={[Autoplay]}
                    loop={true}
                    spaceBetween={30}
                    autoplay={{ delay: 2000, disableOnInteraction: false, pauseOnMouseEnter: true }}
                    breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
                    className="w-full min-w-0"
                >
                    {posts.map((post) => (
                        <SwiperSlide key={post.id} className="pb-10">
                            <SinglePost post={post} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
}
