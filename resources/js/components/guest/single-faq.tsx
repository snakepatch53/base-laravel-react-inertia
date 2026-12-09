import { cn } from '@/lib/utils';
import type { ServiceFaqT } from '@/types';
import { ChevronDownIcon } from 'lucide-react';

export default function SingleFaq({
    num,
    faq,
    className = '',
    ...props
}: { num: number; faq: ServiceFaqT; className?: string } & React.ComponentProps<'details'>) {
    return (
        <details
            className={cn(
                'group open:bg-c4 border-t bg-white open:shadow-sm dark:border-white/10 dark:bg-white/5',
                'dark:open:bg-white/5',
                className,
            )}
            {...props}
        >
            <summary className="focus-visible:ring-c1/40 hover:text-c1 dark:hover:bg-c1/10 flex cursor-pointer list-none items-start justify-between gap-3 px-5 py-5 text-left text-gray-900 transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none dark:text-gray-200">
                <div className="flex items-start gap-3">
                    <span className="text-c1 my-auto items-center text-sm font-bold">{num}</span>
                    <span className="pr-1 text-left text-lg leading-tight font-bold uppercase sm:pr-4 sm:text-xl">{faq.question}</span>
                </div>
                <ChevronDownIcon className="text-c1 mt-0.5 size-4 shrink-0 transition-transform duration-200 group-open:rotate-180 sm:size-5" />
            </summary>
            <div className="text-muted-foreground bg-c4 p-5 text-base leading-relaxed sm:text-lg dark:bg-white/5 dark:text-gray-300">
                {faq.answer}
            </div>
        </details>
    );
}
