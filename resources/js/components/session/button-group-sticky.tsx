import { cn } from '@/lib/utils';

export default function ButtonGroupSticky({ children, className = '' }: { children: React.ReactNode; className?: string }) {
    return (
        <div
            className={cn(
                'bg-background/10 border-background/10 sticky bottom-0 col-span-2 flex gap-5 rounded-lg border p-2 backdrop-blur-sm',
                className,
            )}
        >
            {children}
        </div>
    );
}
