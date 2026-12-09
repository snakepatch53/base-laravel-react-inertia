import { cn } from '@/lib/utils';
import React from 'react';
import { LucideIcon } from '../common/lucide-icon';

export default function TagButton({
    as = 'button',
    size = 'md',
    icon,
    text,
    isActive,
    className = '',
    onClick,
}: {
    as?: 'button' | 'div';
    size?: 'sm' | 'md';
    icon?: React.ComponentPropsWithoutRef<typeof LucideIcon>['icon'];
    text: string;
    isActive: boolean;
    className?: string;
    onClick?: () => void;
}) {
    const Component = as;

    return (
        <Component
            onClick={onClick}
            className={cn(
                'xs:text-base bg-c1/10 hover:text-c2 hover:bg-c1 text-c1-accent border-c1/50 gap-1 rounded-full border px-5 py-1 text-left text-sm font-medium transition-all duration-300',
                className,
                {
                    'from-c1 to-c1-accent text-c2 bg-gradient-to-br': isActive,
                    'text-sm': size === 'sm',
                },
            )}
        >
            {icon && <LucideIcon icon={icon} className="xs:size-3.5 mr-1 mb-0.5 inline size-3" />}
            {text}
        </Component>
    );
}
