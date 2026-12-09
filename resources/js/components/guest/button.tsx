import { cn } from '@/lib/utils';
import * as LucideIcons from 'lucide-react';
import { LucideIcon } from '../common/lucide-icon';

type ButtonProps<T extends React.ElementType> = {
    as?: T;
    size?: 'md' | 'lg' | 'xl';
    variant?: 'primary' | 'secondary' | 'outline' | 'solid' | 'whatsapp';
    label?: string;
    icon?: string | LucideIcons.LucideIcon | null;
    iconLeft?: boolean;
    className?: string;
    classIcon?: string;
    children?: React.ReactNode;
    invert?: boolean;
} & Omit<React.ComponentPropsWithoutRef<T>, 'children' | 'size'>;

export default function Button<T extends React.ElementType = 'button'>({
    as,
    size = 'lg',
    variant = 'primary',
    label = '',
    icon = null,
    iconLeft = false,
    className = '',
    classIcon = '',
    children,
    invert = false,
    ...props
}: ButtonProps<T>) {
    const Component = (as || 'button') as any;

    return (
        <Component
            className={cn(
                'group/btn relative flex h-fit transform items-center justify-center gap-x-1 rounded-xs border border-transparent text-center font-bold text-nowrap transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100 disabled:hover:opacity-50',
                {
                    'bg-c1 dark:hover:bg-c1/80 text-black': variant === 'primary',
                    'from-c2/80 to-c2 hover:from-c2 bg-linear-to-br text-white': variant === 'secondary',
                    'text-c2 border-gray-300 backdrop-blur-sm dark:border-white/10 dark:text-gray-300': variant === 'outline',
                    'border-white/20 text-white hover:bg-white/5': variant === 'outline' && invert,
                    'bg-c3 hover:bg-c2 dark:hover:bg-c2 text-white hover:shadow-lg dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:shadow-lg dark:hover:shadow-white/10':
                        variant === 'solid',
                    'hover:bg-c2 bg-white text-black shadow-lg hover:text-white hover:shadow-xl': variant === 'solid' && invert,
                    'bg-[#25d366] text-white': variant === 'whatsapp',

                    'px-5 py-3 text-sm': size === 'md',
                    'px-6 py-4 text-base': size === 'lg',
                    'px-7 py-5 text-xl': size === 'xl',
                },
                className,
            )}
            {...props}
        >
            {iconLeft && <Icon size={size} icon={icon as any} className={classIcon} left={iconLeft} />}
            <div className="relative z-1 grid">
                <span className="label truncate">{label ? label : ''}</span>
            </div>
            {!iconLeft && <Icon size={size} icon={icon as any} className={classIcon} left={iconLeft} />}
            {children}
        </Component>
    );
}

function Icon({
    icon,
    size,
    className = '',
    left,
}: {
    icon: ButtonProps<any>['icon'];
    size: ButtonProps<any>['size'];
    className?: string;
    left?: boolean;
}) {
    if (!icon) return null;
    return (
        <LucideIcon
            icon={icon as any}
            className={cn(
                'relative z-1 transition-all duration-300',
                {
                    'size-3.5 min-w-3.5': size === 'md',
                    'size-4 min-w-4': size === 'lg',
                    'size-4.5 min-w-4.5': size === 'xl',
                    'group-hover/btn:translate-x-1': !left,
                },
                className,
            )}
        />
    );
}
