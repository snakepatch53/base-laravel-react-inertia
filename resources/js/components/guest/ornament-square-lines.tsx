import { cn } from '@/lib/utils';

export default function OrnamentSquareLines({ className = '' }: { className?: string }) {
    return (
        <>
            {[
                cn('line-l top-1/2 left-0 h-[calc(100%+var(--add))] w-[var(--weiht)] -translate-y-1/2 [--add:1rem] [--weiht:2px]', className),
                cn('line-r top-1/2 right-0 h-[calc(100%+var(--add))] w-[var(--weiht)] -translate-y-1/2 [--add:1rem] [--weiht:2px]', className),
                cn('line-t top-0 left-1/2 h-[var(--weiht)] w-[calc(100%+var(--add))] -translate-x-1/2 [--add:1rem] [--weiht:2px]', className),
                cn('line-b bottom-0 left-1/2 h-[var(--weiht)] w-[calc(100%+var(--add))] -translate-x-1/2 [--add:1rem] [--weiht:2px]', className),
            ].map((className, index) => (
                <span
                    key={index}
                    className={cn(
                        'bg-c2/50 group-hover:bg-c2 absolute z-10 transition-all duration-300 dark:bg-white/10 dark:group-hover:bg-white/30',
                        className,
                    )}
                />
            ))}
        </>
    );
}
