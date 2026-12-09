import { FontAwesomeIcon } from '@/components/common/font-awesome-icon';
import { cn } from '@/lib/utils';
import type { SocialT } from '@/types';

export default function SocialItem({
    size = 'md',
    social,
    className = '',
    invert = false,
}: {
    size?: 'md' | 'lg' | 'xl';
    social: SocialT;
    className?: string;
    invert?: boolean;
}) {
    return (
        <a
            href={social.link}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
                'flex size-full items-center justify-center rounded-lg transition-all duration-300',
                {
                    'size-9': size === 'md',
                    'size-12': size === 'lg',
                    'size-12 rounded': size === 'xl',
                    'bg-c1/20 text-c1 hover:bg-c1/30': invert,
                },
                className,
            )}
        >
            <FontAwesomeIcon
                icon={social.icon}
                className={cn('relative z-1', {
                    'size-2.5 text-[12px]': size === 'md',
                    'text-md size-4.5': size === 'lg',
                })}
            />
        </a>
    );
}
