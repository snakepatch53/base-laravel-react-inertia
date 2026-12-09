import { BlogCard } from '@/components/guest/ist/blog-card';
import { Markdown } from '@/components/guest/ist/markdown';
import SiteLayout from '@/layouts/guest/site-layout';
import type { BlogPost } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

export default function BlogShow({ post, related }: { post: BlogPost; related: BlogPost[] }) {
    return (
        <SiteLayout title={post.title} description={post.description ?? undefined}>
            <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
                <Link
                    href={route('blog.index')}
                    className="text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark inline-flex items-center gap-2 text-sm"
                >
                    <ArrowLeft className="h-4 w-4" /> Volver al blog
                </Link>

                <p className="text-brand-accent-deep dark:text-brand-secondary mt-8 text-xs font-semibold tracking-[0.2em] uppercase">
                    {post.tags_list[0] ?? 'Blog'}
                </p>
                <h1 className="text-foreground dark:text-foreground-dark mt-3 text-4xl font-bold tracking-tight text-balance sm:text-5xl">
                    {post.title}
                </h1>
                <p className="text-foreground-muted dark:text-foreground-muted-dark mt-4 text-sm">{post.author}</p>

                {post.image && (
                    <img
                        src={post.image.url}
                        alt={post.image.alt ?? post.title}
                        className="border-border-soft dark:border-border-dark mt-8 aspect-[16/9] w-full rounded-3xl border object-cover"
                    />
                )}

                {post.content && <Markdown className="mt-10">{post.content}</Markdown>}
            </article>

            {related.length > 0 && (
                <section className="border-border-soft dark:border-border-dark bg-background-alt dark:bg-background-alt-dark border-t">
                    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                        <h2 className="text-foreground dark:text-foreground-dark text-2xl font-bold tracking-tight">Seguí leyendo</h2>
                        <div className="mt-6 grid gap-6 md:grid-cols-3">
                            {related.map((item) => (
                                <BlogCard key={item.id} post={item} />
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </SiteLayout>
    );
}
