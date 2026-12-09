import SinglePost from '@/components/guest/single-post';
import { DefaultLayout } from '@/layouts/guest';
import { cn, statics } from '@/lib/utils';
import type { PostT } from '@/types';
import { usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

export default function Posts() {
    return (
        <DefaultLayout
            title="Blog Posts"
            breadcrumbs={{
                title: 'OUR LATEST BLOG POSTS',
                subTitle: 'STAY UPDATE WITH OUR LATEST INSIGHTS, TIPS, AND INDUSTRY NEWS.',
                badge: 'EXPLORE ALL OUR POSTS',
                bgImage: statics('services.webp'),
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'BLOG', href: route('web.posts') },
                ],
            }}
        >
            <PostsSection />
        </DefaultLayout>
    );
}

function PostsSection({ className = '' }: { className?: string }) {
    const { posts } = usePage<{ posts: PostT[] }>().props;
    const [currentPage, setCurrentPage] = useState(1);
    const perPage = 6; // posts per page
    const blockSize = 6; // number of page numbers to show per block
    const totalPages = Math.max(1, Math.ceil((posts?.length || 0) / perPage));

    const currentBlockStart = Math.floor((currentPage - 1) / blockSize) * blockSize + 1;
    const currentBlockEnd = Math.min(totalPages, currentBlockStart + blockSize - 1);
    const visiblePageNumbers = [] as number[];
    for (let p = currentBlockStart; p <= currentBlockEnd; p++) visiblePageNumbers.push(p);

    const goToPage = (p: number) => {
        if (p < 1 || p > totalPages) return;
        setCurrentPage(p);
        // scroll to top of posts list
        window.scrollTo({ top: 200, behavior: 'smooth' });
    };

    const pagedPosts = posts?.slice((currentPage - 1) * perPage, currentPage * perPage) || [];
    // const diffTags = new Set<string>();
    // posts?.forEach((post) => post.tags_list?.forEach((tag) => diffTags.add(tag)));
    // const [tagActive, setTagActive] = useState<string>('all');
    // const filteredPosts = tagActive === 'all' ? posts : posts.filter((post) => post.tags_list.includes(tagActive));

    return (
        <section className={cn('dark:bg-c1/5 bg-c4 px-5 py-20', className)}>
            <div className="container mx-auto flex flex-col gap-5">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {/* <div className="lg:col-span-1">
                        <div className="sticky top-32 space-y-8"> */}
                    {/* Categories */}
                    {/* <div className="rounded-lg bg-transparent p-6 shadow-md dark:border dark:border-white/10 dark:bg-white/5">
                                <h3 className="mb-4 text-xl font-bold">Categories</h3>

                                
                                <ul className="custom-scrollbar scroll-style max-h-75 space-y-2 overflow-y-auto pr-2">
                                    <li>
                                        <button
                                            className={cn('flex w-full items-center justify-between py-2 transition-colors', {
                                                'text-c1 font-bold': tagActive === 'all',
                                                'hover:text-c1': tagActive !== 'all',
                                            })}
                                            onClick={() => setTagActive('all')}
                                        >
                                            <span className="flex items-center gap-2">
                                                <Tag className="size-4" />
                                                All
                                            </span>
                                            <span className="text-sm text-gray-500">({posts.length})</span>
                                        </button>
                                    </li>
                                    {Array.from(diffTags).map((tag) => {
                                        const count = posts.reduce((acc, post) => acc + (post.tags_list.includes(tag) ? 1 : 0), 0);

                                        return (
                                            <li key={tag}>
                                                <button
                                                    className={cn('flex w-full items-center justify-between py-2 transition-colors', {
                                                        'text-c1 font-bold': tagActive === tag,
                                                        'hover:text-c1': tagActive !== tag,
                                                    })}
                                                    onClick={() => setTagActive(tag)}
                                                >
                                                    <span className="flex items-center gap-2">
                                                        <Tag className="h-4 w-4" />
                                                        {tag}
                                                    </span>
                                                    <span className="text-sm text-gray-500">({count})</span>
                                                </button>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div> */}

                    {/* CTA Widget */}
                    {/* <div className="bg-c1 rounded-lg p-6 text-white">
                                <h3 className="mb-3 text-xl font-bold">Need Help with Your Project?</h3>
                                <p className="mb-4">Get a free estimate from our expert team today.</p>
                                <a
                                    href={`tel:${info.phone}`}
                                    className="text-c1 block w-full rounded-lg bg-white px-6 py-3 text-center font-semibold transition-colors hover:bg-gray-100"
                                >
                                    Call: {info.phone}
                                </a>
                            </div> */}
                    {/* </div>
                    </div> */}

                    <AnimatePresence mode="popLayout">
                        {pagedPosts.map((post, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: 120, scale: 0.95 }}
                                animate={{ opacity: 1, x: 0, scale: 1 }}
                                exit={{ opacity: 0, x: -120, scale: 0.95 }}
                                transition={{ type: 'spring', stiffness: 70, damping: 18, mass: 0.8 }}
                                layout
                            >
                                <SinglePost post={post} />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 flex items-center justify-center gap-2">
                        <button
                            className="px-3 py-1 text-sm"
                            onClick={() => goToPage(Math.max(1, currentBlockStart - blockSize))}
                            disabled={currentBlockStart === 1}
                        >
                            &laquo;
                        </button>
                        <button className="px-3 py-1 text-sm" onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
                            Prev
                        </button>

                        {visiblePageNumbers.map((p) => (
                            <button
                                key={p}
                                className={cn('px-2 text-sm', {
                                    'text-c1 font-bold': p === currentPage,
                                    'hover:text-c1 text-gray-400': p !== currentPage,
                                })}
                                onClick={() => goToPage(p)}
                            >
                                {p}
                            </button>
                        ))}

                        <button className="px-3 py-1 text-sm" onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
                            Next
                        </button>
                        <button
                            className="px-3 py-1 text-sm"
                            onClick={() => goToPage(Math.min(totalPages, currentBlockStart + blockSize))}
                            disabled={currentBlockEnd === totalPages}
                        >
                            &raquo;
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}
