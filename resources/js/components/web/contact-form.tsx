import Form from '@/components/web/form';
import FormLegalFooter from '@/components/web/form-legal-footer';
import GhlForm from '@/components/web/ghl-form';
import type { GhlT } from '@/types';
import { usePage } from '@inertiajs/react';

type ContactFormProps = {
    className?: string;
    classInput?: string;
    withLabels?: boolean;
    minHeight?: number;
    /** Use native A2P-compliant form (required on /contact for SMS registration) */
    forceNative?: boolean;
};

export default function ContactForm({ forceNative = false, ...props }: ContactFormProps) {
    const { ghl } = usePage<{ ghl: GhlT }>().props;
    const useGhl = ghl?.form_enabled && !forceNative;

    if (useGhl) {
        return (
            <div className="flex flex-col gap-4">
                <GhlForm className={props.className} minHeight={props.minHeight} />
                <FormLegalFooter />
                <p className="text-xs text-amber-700 dark:text-amber-300">
                    SMS consent checkboxes must be configured inside the GHL form by your marketing provider for full A2P compliance.
                </p>
            </div>
        );
    }

    return <Form {...props} />;
}
