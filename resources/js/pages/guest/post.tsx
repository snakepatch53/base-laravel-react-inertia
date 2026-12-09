import SinglePost from '@/components/guest/single-post';
import Title from '@/components/guest/title';
import { InputMarkdown } from '@/components/session/form';
import { DefaultLayout } from '@/layouts/guest';
import { cn } from '@/lib/utils';
import type { InfoT, PostT } from '@/types';
import { Link } from '@inertiajs/react';

export default function Post({ posts, post }: { posts: PostT[]; post: PostT; info: InfoT }) {
    const currentIndex = posts.findIndex((p) => p.id === post.id);
    const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : undefined;
    const nextPost = currentIndex >= 0 && currentIndex < posts.length - 1 ? posts[currentIndex + 1] : undefined;
    const relatedPosts = posts.filter((p) => p.id !== post.id && p.tags_list.some((tag) => post.tags_list.includes(tag)));

    return (
        <DefaultLayout
            title={post.title}
            breadcrumbs={{
                title: post.title.toUpperCase(),
                subTitle: post.description,
                badge: 'READ THIS POST',
                bgImage: post.image.url,
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'BLOG', href: route('web.posts') },
                    { title: post.title.toUpperCase(), href: route('web.post', post.slug) },
                ],
            }}
        >
            <section className="px-5 py-12">
                <div className="container mx-auto flex flex-col gap-10">
                    <InputMarkdown value={post.content} editable={false} className="flex-1" />
                    <div className="flex gap-5">
                        {[prevPost, nextPost].map((p, i) =>
                            p ? (
                                <Link
                                    key={i}
                                    href={route('web.post', p.slug)}
                                    className={cn('hover:border-c1 flex flex-1 flex-col rounded-lg border p-5 transition-all duration-200', {
                                        'items-start text-left': i === 0,
                                        'items-end text-right': i !== 0,
                                    })}
                                >
                                    <span className="text-c1 text-xs">{i === 0 ? 'Previous Article ←' : '→ Next Article'}</span>
                                    <div className="grid">
                                        <span className="truncate font-medium">{p?.title}</span>
                                    </div>
                                </Link>
                            ) : (
                                <div key={i} className="flex-1" />
                            ),
                        )}
                    </div>
                </div>
            </section>
            <section className="bg-slate-50 px-5 py-16 dark:bg-white/5">
                <div className="container mx-auto">
                    <Title text={`Other Posts You Might Enjoy`} />
                    <div className="xs:grid-autofill-350 grid gap-5">
                        {relatedPosts.slice(0, 3).map((p) => (
                            <SinglePost key={p.id} post={p} />
                        ))}
                    </div>
                </div>
            </section>
        </DefaultLayout>
    );
}
