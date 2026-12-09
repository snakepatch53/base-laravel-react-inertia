import { Link } from '@inertiajs/react';
import { cn } from '@/lib/utils';
import type { InfoT } from '@/types';
import { usePage } from '@inertiajs/react';

type FormA2pConsentsProps = {
    marketingConsent: boolean;
    nonMarketingConsent: boolean;
    onMarketingChange: (checked: boolean) => void;
    onNonMarketingChange: (checked: boolean) => void;
    processing?: boolean;
    className?: string;
};

export default function FormA2pConsents({
    marketingConsent,
    nonMarketingConsent,
    onMarketingChange,
    onNonMarketingChange,
    processing = false,
    className = '',
}: FormA2pConsentsProps) {
    const { info } = usePage<{ info: InfoT }>().props;

    return (
        <div className={cn('flex flex-col gap-3 sm:col-span-2', className)}>
            <ConsentCheckbox
                checked={marketingConsent}
                onChange={onMarketingChange}
                disabled={processing}
                label={
                    <>
                        I consent to receive marketing and promotional text messages from {info.name} at the phone number provided. Frequency may
                        vary. Message and data rates may apply. Text HELP for assistance, reply STOP to opt out. Text STOP to unsubscribe. I have
                        read and accept the{' '}
                        <Link href={route('web.privacy-policy')} className="text-c1 hover:underline">
                            Privacy Policy
                        </Link>{' '}
                        and{' '}
                        <Link href={route('web.terms-and-conditions')} className="text-c1 hover:underline">
                            Terms &amp; Conditions
                        </Link>{' '}
                        of {info.name}.
                    </>
                }
            />
            <ConsentCheckbox
                checked={nonMarketingConsent}
                onChange={onNonMarketingChange}
                disabled={processing}
                label={
                    <>
                        I consent to receive non-marketing text messages from {info.name} about my order updates, appointment reminders, estimate
                        follow-ups, and project status updates. Frequency may vary. Message and data rates may apply. Text HELP for assistance, reply
                        STOP to opt out. Text STOP to unsubscribe.
                    </>
                }
            />
        </div>
    );
}

function ConsentCheckbox({
    checked,
    onChange,
    disabled,
    label,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
    label: React.ReactNode;
}) {
    return (
        <label className={cn('flex cursor-pointer items-start gap-3 text-sm text-gray-600 dark:text-gray-300', { 'opacity-50': disabled })}>
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                disabled={disabled}
                className="border-c1/30 text-c1 mt-1 size-4 shrink-0 rounded border"
            />
            <span className="leading-relaxed">{label}</span>
        </label>
    );
}
