import PrivacyPolicyContent from '@/components/web/legal/privacy-policy-content';
import CtaContact from '@/components/web/sections/cta-contact';
import { DefaultLayout } from '@/layouts/web';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function PrivacyPolicyPage() {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <DefaultLayout
            title="Privacy Policy"
            breadcrumbs={{
                title: 'PRIVACY POLICY',
                subTitle: 'How we collect, use, and protect your personal information.',
                badge: 'LEGAL',
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'PRIVACY POLICY', href: route('web.privacy-policy') },
                ],
            }}
        >
            <section className="px-5 py-20">
                <div className="container mx-auto max-w-4xl">
                    <PrivacyPolicyContent info={info} />
                </div>
            </section>
            <CtaContact />
        </DefaultLayout>
    );
}
