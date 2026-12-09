import { cn } from '@/lib/utils';
import { Layout } from './layout';

export function InputTextarea({ label, placeholder, error, onChange, className = '', ...props }) {
    return (
        <Layout label={label} error={error} className={cn(className, 'h-auto')}>
            <textarea
                placeholder={placeholder}
                className={cn('field-sizing-content resize-none rounded-md border px-3 py-6')}
                onChange={(e) => onChange(e.target.value)}
                {...props}
            />
        </Layout>
    );
}
