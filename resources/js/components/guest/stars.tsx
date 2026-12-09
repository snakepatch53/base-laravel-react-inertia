import { cn } from '@/lib/utils';
import { StarIcon } from 'lucide-react';

export default function Stars({ size = 'md', count, className = '' }: { size?: 'sm' | 'md' | 'lg'; count: 1 | 2 | 3 | 4 | 5; className?: string }) {
    return (
        <div className={cn('flex items-center', className)}>
            {[...Array(count)].map((_, i) => (
                <StarIcon
                    key={i}
                    className={cn('fill-yellow-400 text-yellow-400', {
                        'size-3': size === 'sm',
                        'size-5': size === 'md',
                        'size-7': size === 'lg',
                    })}
                />
            ))}
            {[...Array(count < 5 ? 5 - count : 0)].map((_, i) => (
                <StarIcon
                    key={i}
                    className={cn('text-slate-300 dark:text-slate-600', {
                        'size-3': size === 'sm',
                        'size-5': size === 'md',
                        'size-7': size === 'lg',
                    })}
                />
            ))}
        </div>
    );
}
