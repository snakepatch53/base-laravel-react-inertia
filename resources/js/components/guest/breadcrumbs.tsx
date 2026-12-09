import { cn } from '@/lib/utils';
import { BreadcrumbsPropsT } from '@/types';
import Link from '../common/link';
import Title from './title';

export default function Breadcrumbs({ items: breadcrumbs, title, subTitle, badge, bgImage, className }: BreadcrumbsPropsT) {
    return (
        <section className={cn('bg-c2 relative flex items-center text-white dark:bg-black/20', className)} style={{ minHeight: 280 }}>
            {bgImage && (
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${bgImage})` }}>
                    <div className="absolute inset-0 bg-[#0F1A2B]/75" />
                </div>
            )}
            <div className="relative z-10 container mx-auto w-full px-6 py-16">
                <div className="mb-4 flex items-center gap-2 text-sm text-white/60">
                    {breadcrumbs.map((b, i) => (
                        <span key={i} className="flex items-center gap-2">
                            {i > 0 && <span>›</span>}
                            {i < breadcrumbs.length - 1 ? (
                                <Link href={b.href} className="transition-colors hover:text-white">
                                    {b.title}
                                </Link>
                            ) : (
                                <span className="text-white">{b.title}</span>
                            )}
                        </span>
                    ))}
                </div>
                <Title badge={badge} text={title} description={subTitle} invert className="max-w-2xl text-left" variant="secondary" />
                {/* <h1 className="text-3xl font-bold text-white!">{title}</h1>
                {subTitle && <p className="mt-3 max-w-2xl text-white/80">{subTitle}</p>} */}
            </div>
        </section>
    );
}
