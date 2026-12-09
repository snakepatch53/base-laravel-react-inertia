import { SiteFooter } from '@/components/guest/ist/site-footer';
import { SiteHeader } from '@/components/guest/ist/site-header';
import type { InstituteInfo } from '@/types';
import { Head, usePage } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface SiteLayoutProps {
    title?: string;
    description?: string;
}

export default function SiteLayout({ title, description, children }: PropsWithChildren<SiteLayoutProps>) {
    const { info } = usePage<{ info: InstituteInfo }>().props;

    const pageTitle = title ? `${title} · Documentación IST Sucúa` : 'Documentación · Base Laravel + React + Inertia';

    return (
        <div className="bg-background text-foreground dark:bg-background-dark dark:text-foreground-dark min-h-svh">
            <Head title={pageTitle}>
                <meta
                    name="description"
                    content={description ?? 'Documentación de la base Laravel + React + Inertia del Instituto Superior Tecnológico Sucúa.'}
                />
            </Head>
            <SiteHeader info={info} />
            <main>{children}</main>
            <SiteFooter info={info} />
        </div>
    );
}
