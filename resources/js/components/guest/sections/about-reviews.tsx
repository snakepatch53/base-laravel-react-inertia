import { ShowIf } from '@/components/common/show-if';
import GhlReviews from '@/components/guest/ghl-reviews';
import useReviews from '@/hooks/guest/use-Reviews';
import { cn } from '@/lib/utils';
import type { GhlT, InfoT, ReviewT } from '@/types';
import { usePage } from '@inertiajs/react';
import { StarIcon } from 'lucide-react';
import { SwiperSlide } from 'swiper/react';
import Button from '../button';
import Title from '../title';

export default function AboutReviews({ className = '' }) {
    const { info, ghl } = usePage<{ info: InfoT; ghl: GhlT }>().props;
    const { reviews } = useReviews();
    // const projects = allServices.map((s) => s.projects).reduce((a, b) => a + b, 0);
    // const { reviews } = useReviews();

    // const reviews: ReviewT[] = [
    //     {
    //         name: 'John Doe',
    //         relativePublishTimeDescription: '2 months ago',
    //         rating: 5,
    //         text: { text: 'Amazing service! They transformed my home and made the process so easy.', languageCode: 'en' },
    //         originalText: { text: 'Amazing service! They transformed my home and made the process so easy.', languageCode: 'en' },
    //         authorAttribution: {
    //             displayName: 'John Doe',
    //             uri: 'https://www.google.com/maps/contrib/123456789012345678901/reviews',
    //             photoUri: 'https://randomuser.me/api/portraits/men/1.jpg',
    //         },
    //         publishTime: '2023-02-15T12:34:56Z',
    //         flagContentUri: 'https://www.google.com/maps/contrib/123456789012345678901/reviews',
    //         googleMapsUri: 'https://www.google.com/maps/contrib/123456789012345678901/reviews',
    //     },
    //     {
    //         name: 'Jane Smith',
    //         relativePublishTimeDescription: '1 month ago',
    //         rating: 4,
    //         text: { text: 'Great experience overall, but there were a few minor issues.', languageCode: 'en' },
    //         originalText: { text: 'Great experience overall, but there were a few minor issues.', languageCode: 'en' },
    //         authorAttribution: {
    //             displayName: 'Jane Smith',
    //             uri: 'https://www.google.com/maps/contrib/123456789012345678902/reviews',
    //             photoUri: 'https://randomuser.me/api/portraits/women/1.jpg',
    //         },
    //         publishTime: '2023-03-10T09:20:30Z',
    //         flagContentUri: 'https://www.google.com/maps/contrib/123456789012345678902/reviews',
    //         googleMapsUri: 'https://www.google.com/maps/contrib/123456789012345678902/reviews',
    //     },
    //     {
    //         name: 'Emily Johnson',
    //         relativePublishTimeDescription: '3 weeks ago',
    //         rating: 5,
    //         text: { text: 'I highly recommend them! Professional, efficient, and friendly.', languageCode: 'en' },
    //         originalText: { text: 'I highly recommend them! Professional, efficient, and friendly.', languageCode: 'en' },
    //         authorAttribution: {
    //             displayName: 'Emily Johnson',
    //             uri: 'https://www.google.com/maps/contrib/123456789012345678903/reviews',
    //             photoUri: 'https://randomuser.me/api/portraits/women/2.jpg',
    //         },
    //         publishTime: '2023-04-01T14:45:00Z',
    //         flagContentUri: 'https://www.google.com/maps/contrib/123456789012345678903/reviews',
    //         googleMapsUri: 'https://www.google.com/maps/contrib/123456789012345678903/reviews',
    //     },
    //     {
    //         name: 'Michael Brown',
    //         relativePublishTimeDescription: '1 week ago',
    //         rating: 3,
    //         text: { text: 'The service was decent, but there were some delays in communication.', languageCode: 'en' },
    //         originalText: { text: 'The service was decent, but there were some delays in communication.', languageCode: 'en' },
    //         authorAttribution: {
    //             displayName: 'Michael Brown',
    //             uri: 'https://www.google.com/maps/contrib/123456789012345678904/reviews',
    //             photoUri: 'https://randomuser.me/api/portraits/men/2.jpg',
    //         },
    //         publishTime: '2023-04-10T11:15:00Z',
    //         flagContentUri: 'https://www.google.com/maps/contrib/123456789012345678904/reviews',
    //         googleMapsUri: 'https://www.google.com/maps/contrib/123456789012345678904/reviews',
    //     },
    // ];

    return (
        <section className={cn('dark:bg-c1/5 bg-slate-50 px-5 py-20 md:py-24', className)}>
            <div className="container mx-auto flex flex-col gap-5">
                <div className="flex flex-row gap-5">
                    <Title number="03" badge="CLIENTS WORDS" text="IN THEIR OWN WORDS" className="max-w-2xl text-left" />
                </div>
                {ghl?.reviews_enabled ? (
                    <GhlReviews />
                ) : (
                    <>
                        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                            {reviews?.map((review, index) => (
                                <SwiperSlide key={index} className="pb-10">
                                    <ReviewCard review={review} />
                                </SwiperSlide>
                            ))}
                        </div>
                        <ShowIf condition={!reviews} as="p" className="mx-auto text-center">
                            Loading reviews...
                        </ShowIf>
                    </>
                )}
                <Button
                    variant="outline"
                    as="a"
                    href={`https://search.google.com/local/writereview?placeid=${info.google_place_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    label="Leave a Review"
                    className="mx-auto w-fit"
                />
            </div>
        </section>
    );
}

// function ReviewCard({ review }: { review: ReviewT }) {
//     return (
//         <div className="flex flex-col gap-5 rounded-lg bg-white p-8 shadow-lg dark:bg-white/5">
//             <div className="flex items-center gap-1">
//                 {[...Array(5)].map((_, i) => (
//                     <StarIcon
//                         key={i}
//                         className={cn('size-4', {
//                             'fill-c1 text-c1': i < review.rating,
//                             'text-gray-300 dark:text-white/20': i >= review.rating,
//                         })}
//                     />
//                 ))}
//             </div>
//             <div className="min-h-20">
//                 <p className="text-c2 line-clamp-3 dark:text-gray-300">{review.text.text}</p>
//             </div>
//             <span className="text-muted-foreground dark:text-gray-400">- {review.authorAttribution.displayName}</span>
//         </div>
//     );
// }

function ReviewCard({ review }: { review: ReviewT }) {
    return (
        <div className="group flex h-full flex-col rounded-xs border border-gray-200 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(15,23,42,0.10)] dark:border-white/10 dark:bg-white/5 dark:shadow-none dark:hover:bg-white/7">
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                        <StarIcon
                            key={i}
                            className={cn('size-3.5 shrink-0', {
                                'fill-c1 text-c1': i < review.rating,
                                'text-gray-300 dark:text-white/20': i >= review.rating,
                            })}
                        />
                    ))}
                </div>
                <span className="text-[11px] font-semibold tracking-[0.16em] text-gray-400 uppercase dark:text-gray-500">Verified</span>
            </div>

            <div className="relative mt-4 flex-1 pl-5">
                <span className="text-c1/80 dark:text-c1/60 absolute top-0 left-0 text-4xl leading-none font-bold">&ldquo;</span>
                <p className="line-clamp-5 text-base leading-7 text-slate-800 dark:text-slate-200">{review.text.text}</p>
            </div>

            <div className="mt-5 border-t border-dashed border-gray-200 pt-4 dark:border-white/10">
                <div className="flex items-center gap-3">
                    {review.authorAttribution.photoUri ? (
                        <img
                            src={review.authorAttribution.photoUri}
                            alt={review.authorAttribution.displayName}
                            className="size-11 rounded-full border border-gray-200 object-cover dark:border-white/10"
                        />
                    ) : (
                        <div className="bg-c1/10 text-c1 dark:bg-c1/15 flex size-11 items-center justify-center rounded-full text-sm font-semibold">
                            {review.authorAttribution.displayName
                                .split(' ')
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join('')}
                        </div>
                    )}

                    <div className="min-w-0">
                        <div className="truncate text-sm font-extrabold tracking-[0.02em] text-slate-900 uppercase dark:text-white">
                            {review.authorAttribution.displayName}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{review.relativePublishTimeDescription}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
