import type { BlogPost } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';

export function BlogCard({ post, className = '' }: { post: BlogPost; className?: string }) {
    return (
        <Link
            href={route('blog.show', post.slug)}
            className={`group border-border-soft dark:border-border-dark dark:bg-background-dark-2 flex flex-col overflow-hidden rounded-3xl border bg-white ${className}`}
        >
            <div className="bg-background-alt dark:bg-background-dark aspect-[16/10] overflow-hidden">
                {post.image && (
                    <img
                        src={post.image.url}
                        alt={post.image.alt ?? post.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                )}
            </div>
            <div className="flex flex-1 flex-col p-6">
                <p className="text-brand-accent-deep dark:text-brand-secondary text-xs font-semibold tracking-[0.14em] uppercase">
                    {post.tags_list[0] ?? 'Blog'}
                </p>
                <h3 className="text-foreground dark:text-foreground-dark mt-2 line-clamp-2 text-xl font-semibold tracking-tight">{post.title}</h3>
                {post.description && (
                    <p className="text-foreground-muted dark:text-foreground-muted-dark mt-3 line-clamp-3 text-sm">{post.description}</p>
                )}
                <span className="text-brand dark:text-brand-secondary mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold">
                    Leer <ArrowUpRight className="h-4 w-4" />
                </span>
            </div>
        </Link>
    );
}
