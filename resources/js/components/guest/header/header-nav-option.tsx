import { ShowIf } from '@/components/common/show-if';
import { cn, fastTry } from '@/lib/utils';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import Link from '../../common/link';
import { LucideIcon } from '../../common/lucide-icon';

export default function HeaderNavOption<T extends React.ElementType = typeof Link>({
    as,
    icon,
    iconLeft = false,
    label,
    href,
    className,
    children,
    childrenClassName,
    ...props
}: {
    as?: T;
    icon?: Parameters<typeof LucideIcon>[0]['icon'];
    iconLeft?: boolean;
    label: string;
    href?: string;
    className?: string;
    children?: React.ReactNode;
    childrenClassName?: string;
} & Omit<React.ComponentPropsWithoutRef<T>, 'children'>) {
    const [isOpen, setIsOpen] = useState(false);
    const handleOpen = (open: boolean) => setIsOpen(open);
    const isActive = fastTry(() => new URL(href).pathname === new URL(window.location.href).pathname);
    const Component = (as || Link) as any;

    return (
        <li
            className={cn('relative flex flex-col justify-center lg:h-full', className)}
            onMouseEnter={() => handleOpen(true)}
            onMouseLeave={() => handleOpen(false)}
        >
            <div
                className={cn(
                    'group text-c2 hover:text-c1 dark:hover:text-c1 flex items-center px-3 transition-all duration-200 dark:text-gray-300',
                    className,
                )}
            >
                <Component href={href} className="flex flex-1 items-center gap-1 py-2" {...props}>
                    {icon && iconLeft && <LucideIcon icon={icon} className="size-3.5" />}
                    <div className="label-container grid">
                        <span className={cn('label truncate font-bold', { 'text-c1 font-bold': isActive })}>{label}</span>
                    </div>
                    {icon && !iconLeft && <LucideIcon icon={icon} className="size-3.5" />}
                </Component>
                <ShowIf
                    condition={!!children}
                    as="button"
                    onClick={(e) => {
                        e.preventDefault();
                        handleOpen(!isOpen);
                    }}
                    className="flex size-5 items-center justify-center rounded-sm"
                >
                    <ChevronDownIcon className={cn('size-3.75 transition-all duration-200', { hidden: !children, 'rotate-180': isOpen })} />
                </ShowIf>
            </div>
            <AnimatePresence>
                {isOpen && !!children && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className={cn(
                            'dark:bg-c3 top-full right-0 left-0 z-10 flex w-full min-w-full flex-col overflow-hidden bg-white py-5',
                            'lg:absolute lg:p-0 lg:shadow-xl',
                            'lg:w-max lg:max-w-xs lg:rounded',
                            childrenClassName,
                        )}
                    >
                        {children}
                    </motion.div>
                )}
            </AnimatePresence>
        </li>
    );
}
