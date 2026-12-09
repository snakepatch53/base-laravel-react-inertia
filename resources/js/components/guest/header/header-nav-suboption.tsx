import Link from '@/components/common/link';
import { ShowIf } from '@/components/common/show-if';
import { cn, fastTry } from '@/lib/utils';

export default function HeaderNavSubOption({
    href,
    title,
    image,
    feat,
    desc,
    className = '',
}: {
    href: string;
    title: string;
    image?: string;
    feat?: string;
    desc?: string;
    className?: string;
}) {
    const isActive = fastTry(() => new URL(href).pathname === new URL(window.location.href).pathname);
    const mobileExcerpt = desc ? excerptWords(desc, 100) : null;

    return (
        <Link
            href={href}
            className={cn(
                'group hover:bg-c1/5 hover:text-c1 dark:hover:text-c1 group relative flex flex-col overflow-hidden border border-gray-200 bg-white shadow-lg transition-all duration-200 hover:border-black lg:hover:-translate-y-0.5 dark:border-white/5 dark:bg-white/5',
                {
                    'font-normal': isActive,
                },
                className,
            )}
        >
            <ShowIf condition={!!image} as="div" className="hidden aspect-10/4 w-full overflow-hidden lg:block">
                <img src={image} alt={title} className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
                {/* <span className="absolute bottom-43 left-4 w-fit bg-white p-1 text-xs font-bold uppercase">{title}</span> */}
            </ShowIf>

            <div className="grid gap-2 p-4 lg:p-5">
                <h3 className="font-c2 text-c2 truncate text-base font-bold uppercase lg:text-lg dark:text-gray-300">{title}</h3>
                <ShowIf condition={!!mobileExcerpt} as="p" className="text-muted-foreground line-clamp-3 text-sm lg:hidden">
                    {mobileExcerpt?.text}
                    {mobileExcerpt?.isTruncated ? '...' : ''}
                </ShowIf>
                <ShowIf condition={!!feat} as="span" className="text-c1 text-md hidden font-semibold lg:block">
                    {feat}
                </ShowIf>
                <ShowIf condition={!!desc} as="p" className="text-muted-foreground line-clamp-2 hidden lg:block">
                    {desc}
                </ShowIf>
            </div>
        </Link>
    );
}

function excerptWords(text: string, maxWords: number) {
    const words = text.trim().split(/\s+/);

    if (words.length <= maxWords) {
        return { text: text.trim(), isTruncated: false };
    }

    return { text: words.slice(0, maxWords).join(' '), isTruncated: true };
}
