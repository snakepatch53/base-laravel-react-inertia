import { Head } from '@inertiajs/react';

import AppearanceTabs from '@/components/session/appearance-tabs';
import HeadingSmall from '@/components/session/heading-small';
import { type BreadcrumbItem } from '@/types';

import AppLayout from '@/layouts/session/app-layout';
import SettingsLayout from '@/layouts/session/settings-layout';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Appearance settings',
        href: '/settings/appearance',
    },
];

export default function Appearance() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Appearance settings" />

            <SettingsLayout>
                <div className="space-y-6">
                    <HeadingSmall title="Appearance settings" description="Update your account's appearance settings" />
                    <AppearanceTabs />
                </div>
            </SettingsLayout>
        </AppLayout>
    );
}
