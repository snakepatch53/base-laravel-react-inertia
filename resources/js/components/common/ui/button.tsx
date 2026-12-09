import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { Loader2, type LucideIcon } from 'lucide-react';

export type ButtonVariant = 'primary' | 'accent' | 'outline' | 'ghost' | 'danger' | 'link';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

type ButtonProps = {
    as?: React.ElementType;
    variant?: ButtonVariant;
    size?: ButtonSize;
    label?: string;
    icon?: LucideIcon;
    iconRight?: boolean;
    loading?: boolean;
    tooltip?: string;
    className?: string;
    classIcon?: string;
    children?: React.ReactNode;
    href?: string;
} & Record<string, any>;

const variants: Record<ButtonVariant, string> = {
    primary:
        'border-brand bg-brand text-white hover:border-brand-accent hover:bg-brand-accent focus-visible:ring-brand-accent/30 dark:border-brand dark:bg-brand dark:hover:border-brand-accent dark:hover:bg-brand-accent',
    accent:
        'border-brand-accent bg-brand-accent text-white hover:border-brand-accent-deep hover:bg-brand-accent-deep focus-visible:ring-brand-accent/30',
    outline:
        'border-border-soft bg-white text-foreground hover:border-brand-accent hover:text-brand-accent-deep focus-visible:ring-brand-accent/25 dark:border-white/15 dark:bg-transparent dark:text-white/80 dark:hover:border-brand-secondary dark:hover:text-brand-secondary',
    ghost:
        'border-transparent text-foreground-muted hover:bg-background-alt hover:text-foreground focus-visible:ring-brand-accent/25 dark:text-white/55 dark:hover:bg-white/5 dark:hover:text-white',
    danger:
        'border-red-500/35 bg-red-500/5 text-red-600 hover:border-red-500 hover:bg-red-500/10 focus-visible:ring-red-400/30 dark:border-red-400/25 dark:text-red-400 dark:hover:border-red-400',
    link: 'border-transparent px-0 text-brand-accent-deep hover:underline focus-visible:ring-brand-accent/25 dark:text-brand-secondary',
};

const sizes: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-[0.625rem]',
    md: 'px-4 py-2 text-[0.6875rem]',
    lg: 'px-5 py-3 text-xs',
    icon: 'size-9 p-0',
};

export function Button({
    as,
    variant = 'primary',
    size = 'md',
    label,
    icon: Icon,
    iconRight = false,
    loading = false,
    tooltip,
    className = '',
    classIcon = '',
    children,
    disabled,
    ...props
}: ButtonProps) {
    const Component = (as || (props.href ? Link : 'button')) as React.ElementType;
    const isDisabled = disabled || loading;
    const iconOnly = !label && !children && !!Icon;

    return (
        <Component
            aria-disabled={isDisabled || undefined}
            disabled={Component === 'button' ? isDisabled : undefined}
            title={tooltip}
            className={cn(
                'group/btn relative inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm border font-bold tracking-[0.12em] uppercase transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45',
                variants[variant],
                isDisabled && 'pointer-events-none opacity-45',
                iconOnly ? sizes.icon : sizes[size],
                className,
            )}
            {...props}
        >
            {loading ? (
                <Loader2 className={cn('size-3.5 shrink-0 animate-spin', classIcon)} />
            ) : (
                Icon &&
                !iconRight && (
                    <Icon
                        className={cn(
                            'shrink-0',
                            iconOnly ? 'size-4' : 'size-3.5',
                            classIcon,
                        )}
                    />
                )
            )}
            {label}
            {children}
            {!loading && Icon && iconRight && <Icon className={cn('size-3.5 shrink-0', classIcon)} />}
        </Component>
    );
}

export function IconButton({
    label,
    icon,
    className = '',
    variant = 'ghost',
    ...props
}: Omit<ButtonProps, 'label' | 'icon' | 'size'> & { label: string; icon: LucideIcon }) {
    return <Button type="button" aria-label={label} tooltip={label} icon={icon} variant={variant} size="icon" className={className} {...props} />;
}
