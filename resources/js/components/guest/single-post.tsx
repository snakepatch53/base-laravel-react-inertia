import { cn } from '@/lib/utils';
import type { PostT } from '@/types';
import { Link } from '@inertiajs/react';
import { formatDistanceToNow } from 'date-fns';
import { ClockIcon, TagIcon } from 'lucide-react';
import Badge from './badge';

export default function SinglePost({ post }: { post: PostT }) {
    const relativeDate = formatDistanceToNow(new Date(post.created_at));

    return (
        <Link
            href={route('web.post', post.slug)}
            className="group flex flex-col gap-3 overflow-hidden rounded-xs border bg-white shadow-lg transition-all duration-300 hover:shadow-xl dark:border-white/5 dark:bg-white/5"
        >
            <div className="relative aspect-video min-h-0 overflow-hidden">
                <img src={post.image.url} alt={post.title} className="size-full object-cover transition-all duration-1000 group-hover:scale-110" />
                <span className="text-c2 absolute top-3 left-3 rounded-xs bg-white px-3 py-1 text-xs">{post.author}</span>
            </div>
            <div className="grid flex-1 gap-3 p-5">
                <div className="xs:flex-row xs:items-center flex flex-col gap-1">
                    {post.tags_list.slice(0, 2).map((tag, index) => (
                        <Badge key={tag} size="sm" icon={TagIcon} text={tag} className={cn('', { 'xs:flex hidden': index > 0 })} />
                    ))}
                    <div className="text-muted-foreground xs:ml-auto flex items-center gap-1">
                        <ClockIcon className="size-3" />
                        <div className="grid">
                            <span className="truncate text-xs font-medium tracking-tight uppercase">{relativeDate}</span>
                        </div>
                    </div>
                </div>
                <h3 className="font-c2 text-c2 mb-2 truncate text-lg font-bold dark:text-gray-300">{post.title}</h3>
                <h4 className="line-clamp-2 text-sm text-gray-600 dark:text-gray-300">{post.description}</h4>
                <div className="border-t-muted flex items-center justify-between gap-2 border-t pt-5 text-xs">
                    <span className="text-muted-foreground mb-2 uppercase">{post.date_str}</span>
                    <span className="text-c1-accent group-hover:text-c1 dark:group-hover:text-c1 font-medium transition-all duration-200 dark:text-white">
                        Read →
                    </span>
                </div>
            </div>
        </Link>
    );
}
