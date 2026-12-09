import { cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';
import Link from '../common/link';
import { ShowIf } from '../common/show-if';

export default function Logo({ withText = false, invert = false, className = '' }) {
    const { info } = usePage<{ info: InfoT }>().props;
    const parts = info.name.split(' ');
    const namePart1 = parts.slice(0, -2).join(' ');
    const namePart2 = parts.slice(-2).join(' ');

    return (
        <Link route="web.home" className={cn('group flex h-12 items-center gap-3', className)}>
            <img src={info.logo} alt={info.name} className={cn('h-full w-auto object-contain', {})} />
            <ShowIf condition={withText} as="div" className="hidden md:block">
                <div
                    className={cn('leading-tight font-bold transition-colors', {
                        'text-white': invert,
                    })}
                >
                    {namePart1}
                </div>
                <div
                    className={cn('text-sm text-gray-600', {
                        'text-gray-400': invert,
                    })}
                >
                    {namePart2}
                </div>
            </ShowIf>
        </Link>
    );
}
