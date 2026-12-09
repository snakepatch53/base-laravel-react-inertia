import { ShowIf } from '@/components/common/show-if';
import Title from '@/components/guest/title';
import { cn } from '@/lib/utils';

export default function Hero({
    className = '',
    title,
    imageUrl,
    children,
}: {
    className?: string;
    title?: React.ComponentProps<typeof Title>;
    imageUrl?: string;
    children?: React.ReactNode;
}) {
    return (
        <section className={cn('bg-c2 dark:bg-c2/10 relative flex min-h-130 flex-col justify-center', className)}>
            <ShowIf condition={!!imageUrl}>
                <img src={imageUrl} alt={title?.text || ''} className="absolute inset-0 size-full object-cover" />
                <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/40 to-black/60" />
            </ShowIf>
            <div className="relative z-1 px-5 py-20">
                <div className="container mx-auto">
                    <ShowIf condition={!!title} as="div" className={cn('max-w-3xl transition-all duration-500')}>
                        <Title {...title} className={cn('mb-0 text-left', title?.className || '')} size={title?.size || 'xl'} invert />
                    </ShowIf>
                    {children}
                </div>
            </div>
        </section>
    );
}
