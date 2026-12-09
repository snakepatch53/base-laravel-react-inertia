import { cn } from '@/lib/utils';
import { LucideIcon } from '../common/lucide-icon';

export default function Badge({
    size = 'md',
    text,
    icon,
    className = '',
    invert,
    children,
}: {
    size?: 'sm' | 'md' | 'lg';
    text?: string;
    icon?: React.ComponentPropsWithRef<typeof LucideIcon>['icon'];
    className?: string;
    invert?: boolean;
    children?: React.ReactNode;
}) {
    return (
        <div
            className={cn(
                'bg-c1/10 text-c1 dark:text-c1 dark:bg-c1-accent/10 flex w-fit items-center gap-2 rounded-xs',
                {
                    'gap-1 px-2 py-0.5 text-sm': size === 'sm',
                    'px-5 py-2 text-base': size === 'md',
                    'text-lg': size === 'lg',
                    'border-white/10 bg-white/5 text-white': invert,
                },
                className,
            )}
        >
            {text && !children && (
                <>
                    {icon && (
                        <LucideIcon
                            icon={icon}
                            className={cn('text-c1-accent dark:text-c1', {
                                'size-3': size === 'sm',
                                'size-5': size === 'md',
                                'size-6': size === 'lg',
                            })}
                        />
                    )}
                    <div className="grid">
                        <span className="truncate">{text}</span>
                    </div>
                </>
            )}
            {children}
        </div>
    );
}
