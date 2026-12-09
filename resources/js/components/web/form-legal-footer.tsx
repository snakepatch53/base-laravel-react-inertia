import { Link } from '@inertiajs/react';

export default function FormLegalFooter({ className = '' }: { className?: string }) {
    return (
        <p className={`text-xs leading-relaxed text-gray-500 dark:text-gray-400 ${className}`}>
            By submitting this form, you agree to our{' '}
            <Link href={route('web.privacy-policy')} className="text-c1 hover:underline">
                Privacy Policy
            </Link>{' '}
            and{' '}
            <Link href={route('web.terms-and-conditions')} className="text-c1 hover:underline">
                Terms &amp; Conditions
            </Link>
            .
        </p>
    );
}
