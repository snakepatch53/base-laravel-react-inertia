import TermsContent from '@/components/web/legal/terms-content';
import CtaContact from '@/components/web/sections/cta-contact';
import { DefaultLayout } from '@/layouts/web';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';

export default function TermsAndConditionsPage() {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <DefaultLayout
            title="Terms and Conditions"
            breadcrumbs={{
                title: 'TERMS & CONDITIONS',
                subTitle: 'Rules and regulations for using our website and SMS communications.',
                badge: 'LEGAL',
                items: [
                    { title: 'HOME', href: route('web.home') },
                    { title: 'TERMS & CONDITIONS', href: route('web.terms-and-conditions') },
                ],
            }}
        >
            <section className="px-5 py-20">
                <div className="container mx-auto max-w-4xl">
                    <TermsContent info={info} />
                </div>
            </section>
            <CtaContact />
        </DefaultLayout>
    );
}
