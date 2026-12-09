import { ShowIf } from '@/components/common/show-if';
import { cn } from '@/lib/utils';

export default function HeaderNavSubmenu({
    title,
    badge,
    description,
    banner,
    className = '',
    children,
}: {
    title: string;
    badge?: string;
    description: string;
    banner: React.ReactNode;
    className?: string;
    children?: React.ReactNode;
}) {
    return (
        <div className={cn('container mx-auto flex gap-10 lg:py-5', className)}>
            <div className="flex flex-1 flex-col gap-8">
                <div className="hidden gap-3 lg:flex lg:flex-col">
                    <div className="flex items-center gap-2">
                        <span className="font-c2 font-bold uppercase">{title}</span>
                        <ShowIf
                            condition={!!badge}
                            as="span"
                            className="bg-c1 animate-pulse rounded-full px-2 py-0.5 text-xs font-medium text-white uppercase"
                        >
                            {badge}
                        </ShowIf>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
                </div>
                <div className="children lg:grid-autofit-250 grid gap-2 lg:gap-4">{children}</div>
            </div>
            <div className="hidden max-w-57 min-w-xs flex-1 lg:block">{banner}</div>
        </div>
    );
}
