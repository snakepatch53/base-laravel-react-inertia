import { cn } from '@/lib/utils';
import type { PostT } from '@/types';
import { Link, usePage } from '@inertiajs/react';

export default function NavRecentPosts({ className = '' }: { className?: string }) {
    const { posts } = usePage<{ posts: PostT[] }>().props;
    return (
        <div className={cn('h-fit rounded-lg border bg-white p-5 dark:border-white/10 dark:bg-white/5', className)}>
            <span className="text-c2 mb-3 block font-semibold dark:text-white">Recent Posts</span>
            <div className="flex flex-col gap-3">
                {posts.slice(0, 8).map((post) => (
                    <Link key={post.id} href={route('web.post', post.slug)} className="group flex gap-2">
                        <img src={post.image.url} alt={post.title} className="aspect-square size-16 rounded-lg object-cover" />
                        <div className="flex flex-col gap-1">
                            <h3 className="font-c2 group-hover:text-c1-accent dark:hover:text-c1 line-clamp-2 text-sm font-semibold transition-all dark:text-white">
                                {post.title}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{post.date_str}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
