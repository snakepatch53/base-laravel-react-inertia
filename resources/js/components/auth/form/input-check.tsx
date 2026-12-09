import { cn } from '@/lib/utils';
import { CheckIcon } from 'lucide-react';
import { Layout } from './layout';

export function InputCheck({ label, error, onChange, className = '', classInput = '', ...props }) {
    const value = props?.value || false;
    const onChangeValue = () => onChange(!value);

    return (
        <Layout label={label} error={error} className={cn('py-4', className)}>
            <button
                type="button"
                className={cn('relative mr-auto aspect-square flex-1 cursor-pointer rounded border', classInput)}
                onClick={onChangeValue}
            >
                <CheckIcon size={30} className={cn('absolute -right-2 -bottom-1 hidden text-green-500 dark:text-green-700', { block: value })} />
            </button>
        </Layout>
    );
}
