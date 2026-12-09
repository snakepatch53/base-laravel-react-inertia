import { DocsSidebar } from '@/components/guest/ist/docs-sidebar';
import { DocsToc } from '@/components/guest/ist/docs-toc';
import SiteLayout from '@/layouts/guest/site-layout';
import type { DocGroup, DocLink, TocItem } from '@/types';
import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { type PropsWithChildren } from 'react';

interface DocsLayoutProps {
    title: string;
    description?: string;
    current: string;
    groups: DocGroup[];
    toc: TocItem[];
    prev: DocLink | null;
    next: DocLink | null;
}

export default function DocsLayout({ title, description, current, groups, toc, prev, next, children }: PropsWithChildren<DocsLayoutProps>) {
    return (
        <SiteLayout title={title} description={description}>
            <details className="border-border-soft dark:border-border-dark bg-background dark:bg-background-dark mx-auto mt-6 max-w-7xl rounded-2xl border px-4 py-3 lg:hidden">
                <summary className="text-foreground dark:text-foreground-dark cursor-pointer text-sm font-semibold">Documentación</summary>
                <div className="mt-4">
                    <DocsSidebar groups={groups} current={current} />
                </div>
            </details>

            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:px-8 xl:grid-cols-[15rem_minmax(0,1fr)_13rem]">
                <div className="hidden lg:block">
                    <DocsSidebar groups={groups} current={current} />
                </div>

                <article className="min-w-0">
                    {children}

                    <nav className="border-border-soft dark:border-border-dark mt-12 grid gap-4 border-t pt-6 sm:grid-cols-2">
                        {prev ? (
                            <Link
                                href={route('docs.show', prev.slug)}
                                className="text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark inline-flex items-center gap-2 text-sm font-medium"
                            >
                                <ArrowLeft className="h-4 w-4" /> {prev.title}
                            </Link>
                        ) : (
                            <span />
                        )}
                        {next ? (
                            <Link
                                href={route('docs.show', next.slug)}
                                className="text-foreground-muted dark:text-foreground-muted-dark hover:text-foreground dark:hover:text-foreground-dark inline-flex items-center justify-end gap-2 text-right text-sm font-medium"
                            >
                                {next.title} <ArrowRight className="h-4 w-4" />
                            </Link>
                        ) : (
                            <span />
                        )}
                    </nav>
                </article>

                <DocsToc items={toc} />
            </div>
        </SiteLayout>
    );
}
