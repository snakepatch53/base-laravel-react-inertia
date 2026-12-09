import { cn } from '@/lib/utils';
import type { PostT } from '@/types';
import { Link } from '@inertiajs/react';
import { formatDistanceToNow } from 'date-fns';
import { ClockIcon, TagIcon } from 'lucide-react';
import Badge from './badge';

export default function SinglePostPost({ post }: { post: PostT }) {
    const relativeDate = formatDistanceToNow(new Date(post.created_at));

    return (
        <Link
            href={route('web.post', post.slug)}
            className="group flex flex-col overflow-hidden rounded-lg border bg-white shadow-lg transition-all duration-300 hover:shadow-xl md:flex-row dark:border-white/5 dark:bg-white/5"
        >
            <div className="relative aspect-16/12 min-h-0 overflow-hidden md:aspect-video md:w-[44%]">
                <img src={post.image.url} alt={post.title} className="size-full object-cover transition-all duration-1000 group-hover:scale-110" />
                <span className="bg-c1 absolute top-3 left-3 rounded-full px-3 py-1 text-xs text-white">{post.author}</span>
            </div>
            <div className="flex flex-1 flex-col gap-3 px-6 py-6 md:px-8 md:py-7">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                    {post.tags_list.slice(0, 2).map((tag, index) => (
                        <Badge key={tag} size="sm" icon={TagIcon} text={tag} className={cn('', { hidden: index > 0 })} />
                    ))}
                    <div className="text-muted-foreground flex items-center gap-1">
                        <ClockIcon className="size-3" />
                        <span className="truncate font-medium tracking-tight uppercase">{relativeDate}</span>
                    </div>
                </div>
                <h3 className="font-c2 text-c2 text-lg leading-tight font-bold md:text-xl dark:text-gray-300">{post.title}</h3>
                <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-300">{post.description}</p>
                <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground uppercase">{post.date_str}</span>
                    <span className="text-c1-accent group-hover:text-c1 dark:group-hover:text-c1 font-medium transition-all duration-200 dark:text-white">
                        Read More →
                    </span>
                </div>
            </div>
        </Link>
    );
}
