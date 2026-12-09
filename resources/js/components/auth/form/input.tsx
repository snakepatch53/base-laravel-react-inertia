import { cn } from '@/lib/utils';
import { Layout } from './layout';

export function Input({ label, error, placeholder, onChange, className = '', classInput = '', ...props }) {
    return (
        <Layout label={label} error={error} className={className}>
            <input
                placeholder={placeholder}
                className={cn('flex flex-1 rounded-md border px-3', classInput)}
                onChange={(e) => onChange(e.target.value)}
                {...props}
            />
        </Layout>
    );
}
